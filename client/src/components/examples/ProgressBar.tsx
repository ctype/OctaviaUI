import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-6 space-y-6 max-w-md">
      <ProgressBar value={80} label="Crop Growth" />
      <ProgressBar value={60} label="Soil Health" />
      <ProgressBar value={90} label="Water Level" showPercentage={false} />
    </div>
  );
}
