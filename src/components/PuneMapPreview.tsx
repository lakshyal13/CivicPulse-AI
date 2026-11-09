import React from 'react';
import { Complaint, IssueCluster } from '../types';
import { MapLibreView } from './MapLibreView';

interface PuneMapPreviewProps {
  complaints?: Complaint[];
  clusters?: IssueCluster[];
  selectedId?: string;
  onSelectComplaint?: (c: Complaint) => void;
  interactivePin?: { lat: number; lng: number };
  onPinChange?: (lat: number, lng: number) => void;
  height?: string;
  zoomLevel?: 'city' | 'ward' | 'street';
}

export const PuneMapPreview: React.FC<PuneMapPreviewProps> = ({
  complaints = [],
  selectedId,
  onSelectComplaint,
  interactivePin,
  onPinChange,
  height = 'h-72',
}) => {
  return (
    <MapLibreView
      height={height}
      interactivePin={interactivePin}
      onPinChange={onPinChange}
      complaints={complaints}
      selectedComplaintId={selectedId}
      onSelectComplaint={onSelectComplaint}
    />
  );
};
