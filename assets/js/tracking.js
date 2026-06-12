/* ===================================
   TRACKING SYSTEM - API INTEGRATION
   =================================== */

const API_BASE = window.YEGA_API_BASE || '';

// Demo tracking data (fallback for offline mode)
const TRACKING_DATABASE = {
  YL202600001: {
    status: 'in_transit',
    location: 'Lokoja Hub',
    eta: 'Today',
    progress: 3,
    sender: 'John Adebayo',
    receiver: 'Sarah Okonkwo',
    from: 'Abuja',
    to: 'Lagos',
    weight: '5.2 kg',
    type: 'Parcel',
  },
  YL202600002: {
    status: 'delivered',
    location: 'Lagos - Ikeja',
    eta: 'Delivered on June 5, 2026',
    progress: 5,
    sender: 'Tech Hub Ltd',
    receiver: 'Michael Eze',
    from: 'Lokoja',
    to: 'Lagos',
    weight: '2.0 kg',
    type: 'Electronics',
  },
};

async function trackShipment(trackingNumberInput, resultContainerId) {
  const trackingNumber = trackingNumberInput.trim().toUpperCase();
  const resultContainer = document.getElementById(resultContainerId);

  if (!resultContainer) return;

  if (!trackingNumber) {
    alert('Please enter a tracking number.');
    return;
  }

  // Show loading state
  resultContainer.classList.add('active');
  renderLoadingSkeleton(resultContainer);

  try {
    let shipmentData = null;
    let history = [];

    if (window.YegaSupabase && window.YegaSupabase.isEnabled && window.YegaSupabase.isEnabled()) {
      const tracked = await window.YegaSupabase.trackShipment(trackingNumber);
      if (!tracked) {
        showTrackingNotFound(resultContainer);
        return;
      }
      history = await window.YegaSupabase.getTrackingHistory(tracked.shipment_id || tracked.id);
      shipmentData = {
        status: tracked.status,
        location: tracked.current_location || 'Shipment created',
        eta: tracked.estimated_delivery || 'Pending confirmation',
        progress: getProgressStep(tracked.status),
        sender: tracked.sender_name || 'Sender',
        receiver: tracked.receiver_name || 'Receiver',
        from: tracked.pickup_state || 'Origin',
        to: tracked.delivery_state || 'Destination',
        weight: tracked.package_weight ? `${tracked.package_weight} kg` : 'Not specified',
        type: tracked.package_type || 'Shipment',
        history
      };
      renderTrackingResult(resultContainer, trackingNumber, shipmentData);
      return;
    }

    if (API_BASE) {
      const response = await fetch(`${API_BASE}/shipments/track/${trackingNumber}`);
      if (response.ok) {
        const result = await response.json();
        shipmentData = {
          status: result.shipment.status,
          location: result.shipment.current_location || 'In Transit',
          eta: result.shipment.estimated_delivery || 'Pending',
          progress: getProgressStep(result.shipment.status),
          sender: result.shipment.bookings?.sender_name || 'Unknown',
          receiver: result.shipment.bookings?.receiver_name || 'Unknown',
          from: result.shipment.bookings?.pickup_state || 'Origin',
          to: result.shipment.bookings?.delivery_state || 'Destination',
          weight: result.shipment.bookings?.package_weight ? `${result.shipment.bookings.package_weight} kg` : '0 kg',
          type: result.shipment.bookings?.package_type || 'Shipment',
          history: result.history || [],
        };
        renderTrackingResult(resultContainer, trackingNumber, shipmentData);
        return;
      }
    }

    showTrackingNotFound(resultContainer);
  } catch (error) {
    console.warn('Tracking lookup failed:', error);
    resultContainer.innerHTML = `
      <div style="text-align:center; padding: 40px;">
        <div style="width: 64px; height: 64px; margin: 0 auto 16px; background: #fff4e5; color: #b45309; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h3 style="color: var(--dark); margin-bottom: 8px;">Tracking service unavailable</h3>
        <p style="color: var(--gray-500);">${escapeTrackingHtml(error.message || 'Please check Supabase configuration and try again.')}</p>
      </div>`;
  }
}

function escapeTrackingHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;'
  }[char]));
}

function getProgressStep(status) {
  const statusMap = {
    pending: 1,
    picked_up: 2,
    in_transit: 3,
    out_for_delivery: 4,
    delivered: 5,
  };
  return statusMap[status] || 1;
}

function showTrackingNotFound(container) {
  container.innerHTML = `
        <div style="text-align:center; padding: 40px;">
            <div style="width: 64px; height: 64px; margin: 0 auto 16px; background: #fee; color: #e74c3c; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            </div>
            <h3 style="color: var(--dark); margin-bottom: 8px;">Tracking Not Found</h3>
            <p style="color: var(--gray-500);">We couldn't find any shipment with that tracking number. Please check the number and try again.</p>
            <p style="color: var(--gray-500); margin-top: 12px; font-size: 0.85rem;">Try demo: <strong>YL202600001</strong></p>
        </div>
    `;
}

function renderLoadingSkeleton(container) {
  container.innerHTML = `
    <div class="tracking-skeleton">
      <div class="skeleton" style="height: 100px; margin-bottom: 20px;"></div>
      <div style="display:grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 18px; margin-bottom: 24px;">
        <div class="skeleton" style="height: 120px;"></div>
        <div class="skeleton" style="height: 120px;"></div>
        <div class="skeleton" style="height: 120px;"></div>
      </div>
      <div class="skeleton" style="height: 240px; margin-bottom: 20px;"></div>
      <div class="skeleton" style="height: 120px;"></div>
    </div>
  `;
}

function initTrackingMap(containerId, from, to) {
  const mapContainer = document.getElementById(containerId);
  if (!mapContainer || typeof L === 'undefined') return;

  mapContainer.innerHTML = '';
  const mapEl = document.createElement('div');
  mapEl.style.width = '100%';
  mapEl.style.height = '320px';
  mapEl.style.borderRadius = '18px';
  mapEl.style.overflow = 'hidden';
  mapContainer.appendChild(mapEl);

  const map = L.map(mapEl).setView([9.0765, 7.3986], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  const bounds = [
    [9.0765, 7.3986],
    [6.4654, 3.4064],
  ];
  map.fitBounds(bounds, { padding: [40, 40] });

  L.marker([9.0765, 7.3986])
    .addTo(map)
    .bindPopup(from || 'Origin');
  L.marker([6.4654, 3.4064])
    .addTo(map)
    .bindPopup(to || 'Destination');
  L.polyline(
    [
      [9.0765, 7.3986],
      [8.5, 6.5],
      [7.5, 5.5],
      [6.4654, 3.4064],
    ],
    {
      color: '#fb6b08',
      weight: 4,
      opacity: 0.85,
    }
  ).addTo(map);
}

function renderTrackingResult(container, trackingNumber, data) {
  const steps = [
    { label: 'Pending', threshold: 1, icon: 'hourglass' },
    { label: 'Picked Up', threshold: 2, icon: 'box' },
    { label: 'In Transit', threshold: 3, icon: 'truck' },
    { label: 'Out For Delivery', threshold: 4, icon: 'navigation' },
    { label: 'Delivered', threshold: 5, icon: 'check' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      picked_up: '#3b82f6',
      in_transit: '#8b5cf6',
      out_for_delivery: '#ec4899',
      delivered: '#10b981',
    };
    return colors[status] || '#6c757d';
  };

  const stepsHTML = steps
    .map((step, idx) => {
      let cls = '';
      if (data.progress > step.threshold) cls = 'completed';
      else if (data.progress === step.threshold) cls = 'active';
      const icon =
        data.progress >= step.threshold
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
          : '';
      return `
            <div class="progress-step ${cls}" style="animation: stagger 0.6s ease forwards; animation-delay: ${idx * 0.1}s; opacity: 0;">
                <div class="progress-dot">${icon}</div>
                <div class="progress-label">${step.label}</div>
            </div>
        `;
    })
    .join('');

  const statusColor = getStatusColor(data.status);

  container.innerHTML = `
        <div style="animation: slideUp 0.5s ease;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
                <div>
                    <div style="font-size: 0.85rem; color: var(--gray-500); text-transform: uppercase; letter-spacing: 1px;">Tracking Number</div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: var(--primary); font-family: var(--font-heading); letter-spacing: 1.5px;">${trackingNumber}</div>
                </div>
                <div style="background: ${statusColor}15; color: ${statusColor}; padding: 12px 20px; border-radius: 50px; font-weight: 700; font-size: 0.95rem; border: 2px solid ${statusColor}33; display: flex; align-items: center; gap: 8px;">
                    <span style="width: 8px; height: 8px; background: ${statusColor}; border-radius: 50%; animation: pulse 2s ease-in-out infinite;"></span>
                    ${formatStatus(data.status)}
                </div>
            </div>
            <div class="tracking-info">
                <div class="tracking-info-item" style="animation: slideInLeft 0.5s ease; animation-delay: 0.1s;">
                    <div class="label">Status</div>
                    <div class="value status" style="color: ${statusColor}; font-weight: 700;">${formatStatus(data.status)}</div>
                </div>
                <div class="tracking-info-item" style="animation: slideInRight 0.5s ease; animation-delay: 0.15s;">
                    <div class="label">Current Location</div>
                    <div class="value">${data.location}</div>
                </div>
                <div class="tracking-info-item" style="animation: slideUp 0.5s ease; animation-delay: 0.2s;">
                    <div class="label">Estimated Delivery</div>
                    <div class="value">${data.eta}</div>
                </div>
            </div>
            <div class="tracking-progress" data-progress="${data.progress}">
                ${stepsHTML}
            </div>
            <div style="margin-top: 32px; padding: 24px; background: linear-gradient(135deg, rgba(8, 31, 77, 0.03), rgba(251, 107, 8, 0.03)); border-radius: 12px; border-left: 4px solid ${statusColor}; display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; font-size: 0.95rem; animation: fadeIn 0.5s ease; animation-delay: 0.3s;">
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">Sender</strong>${data.sender}</div>
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">Receiver</strong>${data.receiver}</div>
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">From</strong>${data.from}</div>
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">To</strong>${data.to}</div>
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">Weight</strong>${data.weight}</div>
                <div><strong style="color:var(--primary); font-weight:600; display: block; margin-bottom: 4px;">Type</strong>${data.type}</div>
            </div>
            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; margin-top: 28px; align-items: start;">
                <div style="background: var(--white); border-radius: 20px; padding: 24px; box-shadow: var(--shadow-md);">
                    <div style="font-weight: 700; margin-bottom: 12px; color: var(--primary);">Delivery Route</div>
                    <div id="trackingMap" style="height: 280px; border-radius: 18px; overflow: hidden;"></div>
                </div>
                <div style="display: grid; gap: 16px;">
                    <div style="background: linear-gradient(135deg, rgba(251, 107, 8, 0.12), rgba(8, 31, 77, 0.05)); border-radius: 20px; padding: 22px; box-shadow: var(--shadow-sm);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;"><div><div style="font-size: 0.85rem; color: var(--gray-500);">Estimated Delivery</div><div style="font-size: 1.2rem; font-weight: 700; color: var(--primary);">${data.eta}</div></div><div style="font-size: 1.4rem; color: var(--accent);"><i class="fa-regular fa-clock" aria-hidden="true"></i></div></div>
                        <div style="font-size: 0.95rem; color: var(--gray-600);">Expected arrival in:</div>
                        <div id="deliveryCountdown" style="font-size: 1.6rem; font-weight: 700; color: var(--accent);"></div>
                    </div>
                    <div style="background: var(--white); border-radius: 20px; padding: 22px; box-shadow: var(--shadow-sm);">
                        <div style="font-weight: 700; margin-bottom: 12px; color: var(--primary);">Driver Information</div>
                        <div style="display: flex; gap: 14px; align-items: center; margin-bottom: 14px;"><div style="width: 56px; height: 56px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700;">DK</div><div><div style="font-weight: 700;">Daniel K.</div><div style="font-size: 0.9rem; color: var(--gray-500);">Lead Rider</div></div></div>
                        <div style="display: grid; gap: 10px; font-size: 0.95rem;">
                            <div><strong style="color: var(--gray-700);">Rating:</strong> 4.9/5</div>
                            <div><strong style="color: var(--gray-700);">Contact:</strong> +234 803 123 4567</div>
                            <div><strong style="color: var(--gray-700);">Vehicle:</strong> YL-2026 Truck</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  initTrackingMap('trackingMap', data.from, data.to);
  renderDeliveryCountdown(data.eta);

  // Add auto-refresh capability
  setTimeout(() => {
    const refreshBtn = document.createElement('button');
    refreshBtn.innerHTML = '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Refresh Status';
    refreshBtn.style.cssText = `
      margin-top: 24px;
      padding: 12px 24px;
      background: linear-gradient(135deg, var(--primary), var(--primary-light));
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    `;
    refreshBtn.onmouseover = () => {
      refreshBtn.style.transform = 'translateY(-2px)';
      refreshBtn.style.boxShadow = 'var(--shadow-lg)';
    };
    refreshBtn.onmouseout = () => {
      refreshBtn.style.transform = 'translateY(0)';
      refreshBtn.style.boxShadow = 'none';
    };
    refreshBtn.onclick = () => trackShipment(trackingNumber, 'trackingResult');
    container.appendChild(refreshBtn);
  }, 500);
}

function formatStatus(status) {
  const statusMap = {
    pending: 'Pending',
    picked_up: 'Picked Up',
    in_transit: 'In Transit',
    out_for_delivery: 'Out For Delivery',
    delivered: 'Delivered',
  };
  return statusMap[status] || status;
}

function renderDeliveryCountdown(etaText) {
  const countdownEl = document.getElementById('deliveryCountdown');
  if (!countdownEl) return;

  let remaining = 0;
  if (etaText.toLowerCase().includes('today')) {
    remaining = 4 * 60 * 60;
  } else if (etaText.toLowerCase().includes('tomorrow')) {
    remaining = 24 * 60 * 60;
  } else {
    remaining = 36 * 60 * 60;
  }

  const updateTimer = () => {
    if (remaining <= 0) {
      countdownEl.textContent = 'Arriving soon';
      return;
    }
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;
    countdownEl.textContent = `${hours}h ${minutes}m ${seconds}s`;
    remaining -= 1;
  };

  updateTimer();
  const interval = setInterval(() => {
    if (remaining <= 0) {
      clearInterval(interval);
      countdownEl.textContent = 'Arriving soon';
      return;
    }
    updateTimer();
  }, 1000);
}

// Attach to tracking forms
document.addEventListener('DOMContentLoaded', function () {
  const trackingForm = document.getElementById('trackingForm');
  if (trackingForm) {
    trackingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = document.getElementById('trackingInput');
      if (input) trackShipment(input.value, 'trackingResult');
    });
  }

  // Pre-populate demo on tracking page if URL has ?tn=
  const urlParams = new URLSearchParams(window.location.search);
  const trackParam = urlParams.get('tn');
  if (trackParam) {
    const input = document.getElementById('trackingInput');
    if (input) {
      input.value = trackParam;
      trackShipment(trackParam, 'trackingResult');
    }
  }
});
