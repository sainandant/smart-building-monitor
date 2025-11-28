import streamlit as st
import pandas as pd
import numpy as np
import plotly.graph_objects as go
import plotly.express as px
from datetime import datetime, timedelta
import time

# Page configuration
st.set_page_config(
    page_title="Smart Building Monitor",
    page_icon="🏢",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
    <style>
    .main {
        padding: 0rem 1rem;
    }
    .metric-card {
        background-color: #f0f2f6;
        padding: 1rem;
        border-radius: 0.5rem;
        margin: 0.5rem 0;
    }
    .alert-banner {
        padding: 1rem;
        border-radius: 0.5rem;
        margin: 1rem 0;
        font-weight: bold;
    }
    .alert-critical {
        background-color: #fee;
        color: #c00;
        border-left: 4px solid #c00;
    }
    .alert-warning {
        background-color: #ffeaa7;
        color: #d63031;
        border-left: 4px solid #fdcb6e;
    }
    </style>
""", unsafe_allow_html=True)

# Initialize session state
if 'data_history' not in st.session_state:
    st.session_state.data_history = []
    st.session_state.start_time = datetime.now()

# Sensor simulation functions
def generate_sensor_data(zone):
    """Generate simulated sensor data for a zone"""
    base_temps = {'Zone A': 22, 'Zone B': 21, 'Zone C': 23, 'Zone D': 22.5}
    base_energy = {'Zone A': 45, 'Zone B': 38, 'Zone C': 52, 'Zone D': 41}

    # Add some variation and occasional anomalies
    temp_variation = np.random.normal(0, 0.5)
    energy_variation = np.random.normal(0, 3)

    # Occasionally create anomalies
    is_anomaly = np.random.random() < 0.05
    if is_anomaly:
        temp_variation += np.random.choice([-3, 3])
        energy_variation += np.random.choice([-15, 15])

    temperature = base_temps[zone] + temp_variation
    humidity = np.random.uniform(45, 65)
    energy = max(0, base_energy[zone] + energy_variation)
    occupancy = int(np.random.uniform(0, 50))
    air_quality = np.random.uniform(350, 600)

    return {
        'zone': zone,
        'timestamp': datetime.now(),
        'temperature': round(temperature, 1),
        'humidity': round(humidity, 1),
        'energy': round(energy, 1),
        'occupancy': occupancy,
        'air_quality': round(air_quality, 0)
    }

def detect_anomalies(data):
    """Detect anomalies in sensor data"""
    anomalies = []

    if data['temperature'] < 18 or data['temperature'] > 26:
        anomalies.append({
            'type': 'critical' if data['temperature'] < 16 or data['temperature'] > 28 else 'warning',
            'message': f"Temperature anomaly in {data['zone']}: {data['temperature']}°C"
        })

    if data['energy'] > 70:
        anomalies.append({
            'type': 'warning',
            'message': f"High energy consumption in {data['zone']}: {data['energy']} kWh"
        })

    if data['air_quality'] > 550:
        anomalies.append({
            'type': 'warning',
            'message': f"Poor air quality in {data['zone']}: {data['air_quality']} ppm CO2"
        })

    return anomalies

# Sidebar
st.sidebar.title("🏢 Smart Building Monitor")
st.sidebar.markdown("---")

# Zone selector
zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D']
selected_zone = st.sidebar.selectbox("Select Zone", zones, index=0)

# Auto-refresh toggle
auto_refresh = st.sidebar.checkbox("Auto-refresh (every 2s)", value=True)

st.sidebar.markdown("---")
st.sidebar.markdown("### About")
st.sidebar.info(
    "Real-time monitoring system for smart building management. "
    "Track temperature, humidity, energy consumption, and air quality across multiple zones."
)

# Main content
st.title("🏢 Smart Building Monitor Dashboard")

# Generate current data
current_data = generate_sensor_data(selected_zone)

# Add to history
if len(st.session_state.data_history) == 0 or \
   (datetime.now() - st.session_state.data_history[-1]['timestamp']).seconds >= 2:
    st.session_state.data_history.append(current_data)

    # Keep only last 50 data points
    if len(st.session_state.data_history) > 50:
        st.session_state.data_history = st.session_state.data_history[-50:]

# Detect anomalies
anomalies = detect_anomalies(current_data)

# Display alerts
if anomalies:
    for anomaly in anomalies:
        alert_class = f"alert-{anomaly['type']}"
        st.markdown(
            f'<div class="alert-banner {alert_class}">⚠️ {anomaly["message"]}</div>',
            unsafe_allow_html=True
        )

# Metrics row
col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric(
        label="🌡️ Temperature",
        value=f"{current_data['temperature']}°C",
        delta=f"{round(current_data['temperature'] - 22, 1)}°C from target"
    )

with col2:
    st.metric(
        label="💧 Humidity",
        value=f"{current_data['humidity']}%",
        delta=None
    )

with col3:
    st.metric(
        label="⚡ Energy",
        value=f"{current_data['energy']} kWh",
        delta=f"{round(current_data['energy'] - 45, 1)} kWh"
    )

with col4:
    st.metric(
        label="👥 Occupancy",
        value=f"{current_data['occupancy']} people",
        delta=None
    )

# Charts
st.markdown("---")

# Prepare data for charts
if len(st.session_state.data_history) > 1:
    df = pd.DataFrame(st.session_state.data_history)

    # Temperature chart
    col1, col2 = st.columns(2)

    with col1:
        st.subheader("🌡️ Temperature Trend")
        fig_temp = go.Figure()
        fig_temp.add_trace(go.Scatter(
            x=df['timestamp'],
            y=df['temperature'],
            mode='lines+markers',
            name='Temperature',
            line=dict(color='#ef4444', width=2),
            marker=dict(size=6)
        ))
        fig_temp.add_hline(y=22, line_dash="dash", line_color="gray",
                          annotation_text="Target: 22°C")
        fig_temp.update_layout(
            height=300,
            margin=dict(l=0, r=0, t=0, b=0),
            xaxis_title="Time",
            yaxis_title="Temperature (°C)",
            hovermode='x unified'
        )
        st.plotly_chart(fig_temp, use_container_width=True)

    with col2:
        st.subheader("⚡ Energy Consumption")
        fig_energy = go.Figure()
        fig_energy.add_trace(go.Bar(
            x=df['timestamp'],
            y=df['energy'],
            name='Energy',
            marker_color='#3b82f6'
        ))
        fig_energy.update_layout(
            height=300,
            margin=dict(l=0, r=0, t=0, b=0),
            xaxis_title="Time",
            yaxis_title="Energy (kWh)",
            hovermode='x unified'
        )
        st.plotly_chart(fig_energy, use_container_width=True)

    # Additional metrics
    col1, col2 = st.columns(2)

    with col1:
        st.subheader("💧 Humidity Levels")
        fig_humidity = go.Figure()
        fig_humidity.add_trace(go.Scatter(
            x=df['timestamp'],
            y=df['humidity'],
            mode='lines+markers',
            name='Humidity',
            line=dict(color='#10b981', width=2),
            fill='tozeroy',
            marker=dict(size=6)
        ))
        fig_humidity.update_layout(
            height=300,
            margin=dict(l=0, r=0, t=0, b=0),
            xaxis_title="Time",
            yaxis_title="Humidity (%)",
            hovermode='x unified'
        )
        st.plotly_chart(fig_humidity, use_container_width=True)

    with col2:
        st.subheader("🌬️ Air Quality")
        fig_air = go.Figure()
        fig_air.add_trace(go.Scatter(
            x=df['timestamp'],
            y=df['air_quality'],
            mode='lines+markers',
            name='CO2 Level',
            line=dict(color='#f59e0b', width=2),
            marker=dict(size=6)
        ))
        fig_air.add_hline(y=500, line_dash="dash", line_color="red",
                         annotation_text="Warning: 500 ppm")
        fig_air.update_layout(
            height=300,
            margin=dict(l=0, r=0, t=0, b=0),
            xaxis_title="Time",
            yaxis_title="CO2 (ppm)",
            hovermode='x unified'
        )
        st.plotly_chart(fig_air, use_container_width=True)

else:
    st.info("Collecting data... Charts will appear after a few seconds.")

# Data table
st.markdown("---")
st.subheader("📊 Recent Data")
if len(st.session_state.data_history) > 0:
    df_display = pd.DataFrame(st.session_state.data_history[-10:])
    df_display['timestamp'] = df_display['timestamp'].dt.strftime('%H:%M:%S')
    st.dataframe(df_display, use_container_width=True, hide_index=True)

# Auto-refresh
if auto_refresh:
    time.sleep(2)
    st.rerun()
