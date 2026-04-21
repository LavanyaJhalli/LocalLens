import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultCenter = [20.5937, 78.9629];

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

function MapViewport({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom(), {
      animate: true
    });
  }, [center, map]);

  return null;
}

function MapBounds({ issues, selectedPosition }) {
  const map = useMap();

  useEffect(() => {
    const points = [];

    if (selectedPosition) {
      points.push([selectedPosition.latitude, selectedPosition.longitude]);
    }

    issues.forEach((issue) => {
      if (
        typeof issue.location?.latitude === "number" &&
        typeof issue.location?.longitude === "number"
      ) {
        points.push([issue.location.latitude, issue.location.longitude]);
      }
    });

    if (points.length > 1) {
      map.fitBounds(points, {
        padding: [36, 36]
      });
    }
  }, [issues, map, selectedPosition]);

  return null;
}

function MapSelection({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect({
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6))
      });
    }
  });

  return null;
}

function getCenter(selectedPosition, issues) {
  if (selectedPosition) {
    return [selectedPosition.latitude, selectedPosition.longitude];
  }

  const firstIssueWithCoordinates = issues.find(
    (issue) =>
      typeof issue.location?.latitude === "number" &&
      typeof issue.location?.longitude === "number"
  );

  if (firstIssueWithCoordinates) {
    return [
      firstIssueWithCoordinates.location.latitude,
      firstIssueWithCoordinates.location.longitude
    ];
  }

  return defaultCenter;
}

function IssueMap({
  issues = [],
  selectedPosition = null,
  onLocationSelect,
  height = 360,
  readOnly = false,
  emptyMessage = "No mapped issues available yet."
}) {
  const center = getCenter(selectedPosition, issues);
  const issuesWithCoordinates = issues.filter(
    (issue) =>
      typeof issue.location?.latitude === "number" &&
      typeof issue.location?.longitude === "number"
  );

  if (!selectedPosition && !issuesWithCoordinates.length) {
    return (
      <div className="grid min-h-[240px] place-items-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-6 text-center">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <MapContainer
        center={center}
        zoom={selectedPosition || issues.length ? 13 : 5}
        className="issue-map"
        style={{ height: `${height}px` }}
        >
          <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapViewport center={center} />
        <MapBounds issues={issuesWithCoordinates} selectedPosition={selectedPosition} />
        {!readOnly && onLocationSelect && <MapSelection onLocationSelect={onLocationSelect} />}

        {issuesWithCoordinates.map((issue) => (
            <Marker
              key={issue._id}
              position={[issue.location.latitude, issue.location.longitude]}
            >
              <Popup>
                <div className="space-y-1">
                  <strong className="text-sm font-semibold text-slate-900">{issue.title}</strong>
                  <p className="text-sm text-slate-600">{issue.location.address}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-civic-700">
                    {issue.status}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}

        {selectedPosition && (
          <Marker position={[selectedPosition.latitude, selectedPosition.longitude]}>
            <Popup>
              <span className="text-sm font-medium text-slate-800">Selected issue location</span>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

export default IssueMap;
