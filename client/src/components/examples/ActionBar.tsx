import ActionBar from '../ActionBar';

export default function ActionBarExample() {
  return (
    <ActionBar
      onCopyAll={() => console.log('Copy all triggered')}
      disabled={false}
      keywordCount={25}
    />
  );
}
