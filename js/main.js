/**
 * TBM Live Transit Telematics & Anti-Phantom Logic
 * Experiential Interactive Script by Daniel, Product Manager
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // VIEW MODE SWITCHER (Experiential Journey vs Executive 10-Part Case Study)
  // =========================================================================
  const modeTabs = document.querySelectorAll('.mode-tab');
  const part1Section = document.getElementById('part-1-experiential');
  const part2Section = document.getElementById('part-2-casestudy');

  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetMode = tab.getAttribute('data-mode');
      if (targetMode === 'experiential') {
        if (part1Section) part1Section.style.display = 'block';
        if (part2Section) part2Section.style.display = 'none';
        part1Section.scrollIntoView({ behavior: 'smooth' });
      } else if (targetMode === 'casestudy') {
        if (part1Section) part1Section.style.display = 'none';
        if (part2Section) part2Section.style.display = 'block';
        part2Section.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Show both
        if (part1Section) part1Section.style.display = 'block';
        if (part2Section) part2Section.style.display = 'block';
      }
    });
  });

  // =========================================================================
  // 1. PHASE 1: CASCADING TRANSFER FAILURE SIMULATOR
  // =========================================================================
  const delaySlider = document.getElementById('delay-slider');
  const delayDisplay = document.getElementById('delay-val-display');
  const busArrivalBox = document.getElementById('bus-arrival-time');
  const transferStatusBox = document.getElementById('transfer-status');
  const totalCommuteBox = document.getElementById('total-commute-penalty');
  const disintermediateThreat = document.getElementById('threat-disinter-level');
  const modalThreat = document.getElementById('threat-modal-level');

  if (delaySlider) {
    const updateCascade = () => {
      const delay = parseInt(delaySlider.value);
      delayDisplay.textContent = `+${delay} min`;

      // Base schedule: Bus scheduled arrival at Transfer Hub: 08:15. Tram departure: 08:20 (5 min buffer).
      if (delay <= 4) {
        // Transfer made
        busArrivalBox.textContent = `08:${15 + delay} (On time for Tram)`;
        busArrivalBox.className = 'timeline-box success';

        transferStatusBox.innerHTML = `<strong>Tram B Caught</strong><br><span style="font-size:0.8rem; color:#4ade80;">Buffer remaining: ${5 - delay} min</span>`;
        transferStatusBox.className = 'timeline-box success';

        totalCommuteBox.innerHTML = `<strong>25 min</strong><br><span style="font-size:0.8rem; color:#94a3b8;">Normal baseline</span>`;
        totalCommuteBox.className = 'timeline-box success';

        disintermediateThreat.textContent = 'Low (User stays in TBM App)';
        disintermediateThreat.style.color = '#4ade80';
        modalThreat.textContent = 'Stable (Rider keeps public transit)';
        modalThreat.style.color = '#4ade80';
      } else {
        // Transfer missed!
        const missedBy = delay - 5;
        busArrivalBox.textContent = `08:${15 + delay} (Bus delayed)`;
        busArrivalBox.className = 'timeline-box failed';

        transferStatusBox.innerHTML = `<strong>Transfer FAILED</strong><br><span style="font-size:0.8rem; color:#f87171;">Missed Tram B by ${missedBy} min!</span>`;
        transferStatusBox.className = 'timeline-box failed';

        const totalTime = 25 + 20 + delay; // 20 min headway penalty
        totalCommuteBox.innerHTML = `<strong>${totalTime} min</strong><br><span style="font-size:0.8rem; color:#f87171;">+${20 + delay} min penalty (+${Math.round(((totalTime - 25)/25)*100)}%)</span>`;
        totalCommuteBox.className = 'timeline-box failed';

        disintermediateThreat.textContent = 'CRITICAL: Rider permanently switches to Google Maps / Citymapper';
        disintermediateThreat.style.color = '#fb7185';
        modalThreat.textContent = 'HIGH: Rider defects to personal car or Uber/Bolt ride-hailing';
        modalThreat.style.color = '#fb7185';
      }
    };

    delaySlider.addEventListener('input', updateCascade);
    updateCascade();
  }

  // =========================================================================
  // 2. PHASE 2: SARCIGNAN -> KEDGE EMPIRICAL TEARDOWN STEPPER
  // =========================================================================
  const stepBtns = document.querySelectorAll('.step-btn');
  const appStatusText = document.getElementById('teardown-app-status');
  const appVehicleState = document.getElementById('teardown-vehicle-state');
  const countdownCard = document.getElementById('teardown-countdown-card');
  const riderActionText = document.getElementById('teardown-rider-action');
  const physicalRealityText = document.getElementById('teardown-physical-reality');

  const teardownData = {
    1: {
      time: "t = 0 min",
      appStatus: "Line 87 arriving in 2 min",
      vehicleState: "Live pin displayed at stop approach",
      isClosed: false,
      riderAction: "Rider waits patiently at Sarcignan stop.",
      physicalReality: "Bus 87 is physically delayed 1.2km away in Talence bottleneck traffic."
    },
    2: {
      time: "t = 1 min",
      appStatus: "Line 87 arriving in 1 min",
      vehicleState: "Linear decrement without GPS geofence check",
      isClosed: false,
      riderAction: "Rider readies transit pass for boarding.",
      physicalReality: "Bus 87 has barely moved 50 meters due to congestion."
    },
    3: {
      time: "t = 2 min (Scheduled Expiration)",
      appStatus: "Trip Marked 'Closed / Departed'",
      vehicleState: "VEHICLE DROPPED FROM SCREEN (Vanishing Bus State)",
      isClosed: true,
      riderAction: "Rider experiences shock: 'Did I just miss the bus?' Panics about missing university lecture.",
      physicalReality: "Bus 87 is STILL EN ROUTE, actively broadcasting live GPS coordinates in GTFS-RT!"
    },
    4: {
      time: "t = 3 min",
      appStatus: "No active bus displayed on Line 87",
      vehicleState: "Screen blank / showing next bus in 30 min",
      isClosed: true,
      riderAction: "RIDER ABANDONS STOP. Crosses busy multi-lane avenue to intercept alternate Line 482.",
      physicalReality: "Bus 87 clears bottleneck and accelerates toward Sarcignan stop."
    },
    5: {
      time: "t = 12 min (+10 min after departure flag)",
      appStatus: "App shows zero correlation to reality",
      vehicleState: "Ghost state: Telemetry ignored by client countdown",
      isClosed: true,
      riderAction: "Rider spots Bus 87 physically pulling up across the street! Forced to scramble back through traffic.",
      physicalReality: "Bus 87 arrives at original stop, doors open, exactly when rider is stranded across the street."
    }
  };

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stepBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const stepNum = btn.getAttribute('data-step');
      const data = teardownData[stepNum];

      if (data) {
        appStatusText.textContent = data.appStatus;
        appVehicleState.textContent = data.vehicleState;
        riderActionText.textContent = data.riderAction;
        physicalRealityText.textContent = data.physicalReality;

        if (data.isClosed) {
          countdownCard.classList.add('closed');
        } else {
          countdownCard.classList.remove('closed');
        }
      }
    });
  });

  // Open Data / Loi LOM Tabs
  const inspectorTabs = document.querySelectorAll('.inspector-tab');
  const inspectorCode = document.getElementById('inspector-code-content');

  const inspectorPayloads = {
    'gtfs-vp': `// GTFS-RT VehiclePositions (Public Feed: datahub.bordeaux-metropole.fr)
{
  "entity": [
    {
      "id": "VEH_87_1042",
      "vehicle": {
        "trip": {
          "trip_id": "TRIP_87_KEDGE_0815",
          "route_id": "LINE_87",
          "schedule_relationship": "SCHEDULED"
        },
        "position": {
          "latitude": 44.793214,
          "longitude": -0.598412,
          "bearing": 142.5,
          "speed": 6.8 // km/h (stuck in congestion)
        },
        "timestamp": 1731075600,
        "congestion_level": "RUNNING_SLOWLY"
      }
    }
  ]
}
/* PROOF: GPS coordinates were broadcasting in real time!
   The app dropped the bus because of timetable timer expiration, NOT missing hardware. */`,

    'gtfs-tu': `// GTFS-RT TripUpdates Feed
{
  "entity": [
    {
      "id": "TU_87_1042",
      "trip_update": {
        "trip": { "trip_id": "TRIP_87_KEDGE_0815" },
        "stop_time_update": [
          {
            "stop_id": "STOP_SARCIGNAN",
            "arrival": {
              "delay": 580, // +9.6 minutes behind schedule!
              "time": 1731076200
            }
          }
        ]
      }
    }
  ]
}`,

    'saeiv': `// Central SAEIV Telematics Feed (Bordeaux Métropole / Keolis)
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "vehicule_id": "871042",
        "ligne": "87",
        "sens": "ALLER",
        "terminus": "KEDGE Business School",
        "retard_secondes": 592,
        "etat_geofence": "APPROACHING_STOP_SARCIGNAN",
        "statut_client_tbm": "PREMATURELY_CLOSED" // Client bug!
      },
      "geometry": { "type": "Point", "coordinates": [-0.598412, 44.793214] }
    }
  ]
}`,

    'totalbug': `// TotalBug Public Community Incident Log
[2026-11-04 08:35:12 CET] INCIDENT REPORT #TBM-84912
Severity: High (Affecting Stop Displays & Mobile App)
Reported by: Bordeaux Métropole Operations
Summary: "The buses and trams are running normally, but real-time arrival countdowns 
are failing to synchronize on mobile applications and stop screens. Vehicles disappear 
from screens while still en route."
Root Cause: Client countdown desynchronization from SAEIV backend telemetry.`
  };

  inspectorTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      inspectorTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const feedType = tab.getAttribute('data-feed');
      if (inspectorCode && inspectorPayloads[feedType]) {
        inspectorCode.textContent = inspectorPayloads[feedType];
      }
    });
  });

  // =========================================================================
  // 3. PHASE 4: RICE SCORED PRIORITIZATION SWITCHER
  // =========================================================================
  const riceRows = document.querySelectorAll('.rice-row-option');
  const riceDetailTitle = document.getElementById('rice-detail-title');
  const riceDetailContent = document.getElementById('rice-detail-content');

  const riceDetails = {
    'opt-a': {
      title: "Option A: Text Micro-Status Engine (Deferred to V2 Integration)",
      content: `
        <strong>Mechanics:</strong> Displays dynamic text badges beneath timetable countdowns (e.g. <em>"In traffic – updated 20s ago"</em>).<br><br>
        <strong>RICE Assessment:</strong> Reach: High (all stop screens) | Impact: Moderate | Confidence: 80% | Effort: 2 PM.<br><br>
        <strong>Why Deferred:</strong> While fast to build, numeric countdowns still rely on abstract numbers. During non-linear traffic delays, numbers fluctuate erratically and fail to alleviate the rider's spatial uncertainty. Retained as secondary metadata for V2.
      `
    },
    'opt-b': {
      title: "Option B: Live Route Vector Map (SELECTED CORE V1 MVP)",
      content: `
        <strong>Mechanics:</strong> An interactive map corridor rendering the physical approaching vehicle pin directly over the street line in real time.<br><br>
        <strong>RICE Assessment:</strong> Reach: High (all route searches) | Impact: Massive | Confidence: 90% | Effort: 4 PM.<br><br>
        <strong>Why it Won:</strong> Spatial visibility directly mirrors rideshare mental models (Uber/Bolt). When riders physically see the bus moving along the avenue, spatial certainty eliminates the anxiety that causes panic stops and route abandonments. Accepted trade-off: higher rendering effort and mobile data management.
      `
    },
    'opt-c': {
      title: "Option C: Crowdsourced Check-In ('Did it arrive?') — EXPLICITLY KILLED",
      content: `
        <strong>Mechanics:</strong> In-app popups asking waiting riders at stops to manually tap 'Yes/No' when a bus arrives.<br><br>
        <strong>RICE Assessment:</strong> Reach: Low (suburban line drop-off) | Impact: Low | Confidence: 30% | Effort: 3 PM.<br><br>
        <span style="color: #fb7185;"><strong>Why it was Explicitly Killed:</strong></span> Suffers from <strong>fatal survivorship bias</strong>. Frustrated or rushing commuters ignore banners. Most critically, on low-frequency suburban corridors (e.g., Line 87), cold-start empty states leave the app with zero data, destroying trust where reliability is needed most.
      `
    }
  };

  riceRows.forEach(row => {
    row.addEventListener('click', () => {
      riceRows.forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');

      const opt = row.getAttribute('data-opt');
      if (riceDetails[opt]) {
        riceDetailTitle.textContent = riceDetails[opt].title;
        riceDetailContent.innerHTML = riceDetails[opt].content;
      }
    });
  });

  // =========================================================================
  // 4. PHASE 5: 3-STAGE DEGRADED TELEMETRY FALLBACK ENGINE SIMULATOR
  // =========================================================================
  const fallbackSlider = document.getElementById('fallback-slider');
  const fallbackSecsDisplay = document.getElementById('fallback-seconds-display');
  const fallbackStageBadge = document.getElementById('fallback-stage-badge');
  const fallbackPinState = document.getElementById('fallback-pin-state');
  const fallbackAlertMsg = document.getElementById('fallback-alert-msg');

  if (fallbackSlider) {
    const updateFallbackEngine = () => {
      const s = parseInt(fallbackSlider.value);
      fallbackSecsDisplay.textContent = `${s} seconds since last telemetry ping`;

      if (s <= 60) {
        // Stage 1: 0s - 60s
        fallbackStageBadge.className = 'stage-badge badge-amber';
        fallbackStageBadge.innerHTML = '⚡ Stage 1 (0s - 60s): Updating signal...';
        fallbackPinState.innerHTML = '<span style="color:#fbbf24;">● Live Moving Pin Active</span> (Pulsing amber dot)';
        fallbackAlertMsg.innerHTML = '<span style="color:#94a3b8;">Minor telemetry gap. Vehicle coordinate dead-reckoning continues at 60 FPS.</span>';
      } else if (s <= 120) {
        // Stage 2: 61s - 120s
        fallbackStageBadge.className = 'stage-badge badge-warning';
        fallbackStageBadge.innerHTML = '⚠️ Stage 2 (61s - 120s): Reconnecting to vehicle...';
        fallbackPinState.innerHTML = '<span style="color:#fb923c;">▲ Stationary Pin Position</span> (Signal hold with warning indicator)';
        fallbackAlertMsg.innerHTML = '<span style="color:#fb923c;">Network delay between bus SAEIV transmitter and municipal hub. System holding last verified GPS position.</span>';
      } else {
        // Stage 3: > 120s
        fallbackStageBadge.className = 'stage-badge badge-fallback';
        fallbackStageBadge.innerHTML = '🛑 Stage 3 (> 120s): Graceful Timetable Fallback';
        fallbackPinState.innerHTML = '<span style="color:#fb7185;">✕ Live Pin Removed</span> (Reverts to static timetable)';
        fallbackAlertMsg.innerHTML = '<strong style="color:#fb7185;">ALERT DISPLAYED:</strong> <em>"Live signal lost – Estimated from schedule. Consider checking alternative lines."</em>';
      }
    };

    fallbackSlider.addEventListener('input', updateFallbackEngine);
    updateFallbackEngine();
  }

  // =========================================================================
  // 5. PHASE 6: ROLLOUT & FALSIFICATION TRIGGER CALCULATOR
  // =========================================================================
  const abandonSlider = document.getElementById('rollout-abandon-slider');
  const ticketsSlider = document.getElementById('rollout-ticket-slider');
  const staleSlider = document.getElementById('rollout-stale-slider');

  const abandonDisplay = document.getElementById('abandon-display-val');
  const ticketsDisplay = document.getElementById('ticket-display-val');
  const staleDisplay = document.getElementById('stale-display-val');

  const rolloutStatusCard = document.getElementById('rollout-decision-status');

  if (abandonSlider && ticketsSlider && staleSlider) {
    const checkRolloutGates = () => {
      const abandonDrop = parseInt(abandonSlider.value);
      const ticketDrop = parseInt(ticketsSlider.value);
      const staleRate = parseFloat(staleSlider.value);

      abandonDisplay.textContent = `-${abandonDrop}%`;
      ticketsDisplay.textContent = `-${ticketDrop}%`;
      staleDisplay.textContent = `${staleRate.toFixed(1)}%`;

      // Falsification check first (Guardrail Metric)
      if (staleRate > 1.0) {
        rolloutStatusCard.className = 'decision-rule-card halt';
        rolloutStatusCard.innerHTML = `
          <h4 style="color:#fb7185; margin-bottom:8px;">⛔ HALT / ROLLBACK TRIGGERED</h4>
          <p style="font-size:0.9rem; color:#f8fafc; margin-bottom:6px;">
            <strong>Falsification breach:</strong> Stale telemetry exposure rate (${staleRate.toFixed(1)}%) exceeds the <strong>1.0% guardrail limit</strong>!
          </p>
          <span style="font-size:0.8rem; color:#fca5a5;">Immediate action: Pause cohort rollout, fall back to schedule, investigate telemetry pipeline dropped packets.</span>
        `;
      } else if (abandonDrop >= 25 && ticketDrop >= 30) {
        rolloutStatusCard.className = 'decision-rule-card proceed';
        rolloutStatusCard.innerHTML = `
          <h4 style="color:#4ade80; margin-bottom:8px;">✅ SCALE TO 100% APPROVED</h4>
          <p style="font-size:0.9rem; color:#f8fafc; margin-bottom:6px;">
            <strong>Success thresholds met:</strong> Route abandonment reduced by ${abandonDrop}% (threshold $\\ge 25\\%$) and support complaints dropped by ${ticketDrop}% (threshold $\\ge 30\\%$). Stale exposure is safely guarded at ${staleRate.toFixed(1)}% (&lt; 1.0%).
          </p>
          <span style="font-size:0.8rem; color:#86efac;">Proceed with network-wide rollout across all 4 tram lines and 80+ bus lines.</span>
        `;
      } else {
        rolloutStatusCard.className = 'decision-rule-card';
        rolloutStatusCard.style.borderColor = '#eab308';
        rolloutStatusCard.innerHTML = `
          <h4 style="color:#fde047; margin-bottom:8px;">⏳ COHORT TESTING IN PROGRESS (10% Sample)</h4>
          <p style="font-size:0.9rem; color:#f8fafc; margin-bottom:6px;">
            Current metrics are trending, but have not yet satisfied both scale criteria (Need: Abandonment $\\ge 25\\%$, Tickets $\\ge 30\\%$).
          </p>
          <span style="font-size:0.8rem; color:#94a3b8;">Gathering statistical significance along Line 87 test corridor.</span>
        `;
      }
    };

    abandonSlider.addEventListener('input', checkRolloutGates);
    ticketsSlider.addEventListener('input', checkRolloutGates);
    staleSlider.addEventListener('input', checkRolloutGates);
    checkRolloutGates();
  }

});
