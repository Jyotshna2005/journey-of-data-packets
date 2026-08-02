import { SimulationStats, NetworkMode } from '../types';

export function exportStatsAsJSON(stats: SimulationStats, currentMode: NetworkMode) {
  const exportData = {
    app: "Journey of Data Packets",
    developer: "Jyothsnarani Sahoo",
    exportTimestamp: new Date().toISOString(),
    networkMode: currentMode,
    metrics: {
      packetsSent: stats.packetsSent,
      packetsDelivered: stats.packetsDelivered,
      packetsLost: stats.packetsLost,
      packetsDelayed: stats.packetsDelayed,
      retransmissions: stats.retransmissions,
      averageLatencyMs: stats.averageLatency,
      currentSpeedMbps: stats.currentSpeedMbps,
      successRatePercentage: stats.successRate,
      activeConnections: stats.activeConnections,
      totalDataTransferredKB: stats.totalDataTransferredKB,
      networkHealth: stats.health,
      uptimeSeconds: Math.floor((Date.now() - stats.startTime) / 1000)
    }
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(exportData, null, 2)
  )}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `data-packets-sim-${Date.now()}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function exportStatsAsCSV(stats: SimulationStats, currentMode: NetworkMode) {
  const uptimeSeconds = Math.floor((Date.now() - stats.startTime) / 1000);
  const rows = [
    ["Metric", "Value"],
    ["Application", "Journey of Data Packets"],
    ["Developer", "Jyothsnarani Sahoo"],
    ["Export Date", new Date().toLocaleString()],
    ["Network Mode", currentMode],
    ["Packets Sent", stats.packetsSent],
    ["Packets Delivered", stats.packetsDelivered],
    ["Packets Lost", stats.packetsLost],
    ["Packets Delayed", stats.packetsDelayed],
    ["Retransmissions", stats.retransmissions],
    ["Average Latency (ms)", stats.averageLatency],
    ["Current Speed (Mbps)", stats.currentSpeedMbps],
    ["Success Rate (%)", stats.successRate],
    ["Active Connections", stats.activeConnections],
    ["Total Data Transferred (KB)", stats.totalDataTransferredKB],
    ["Network Health", stats.health],
    ["Simulation Uptime (sec)", uptimeSeconds]
  ];

  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `data-packets-sim-${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}
