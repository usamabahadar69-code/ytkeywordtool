import KeywordList from '../KeywordList';

export default function KeywordListExample() {
  const keywords = [
    'how to make money online',
    'how to make money from home',
    'how to make money on youtube',
    'how to make money fast',
    'how to make money as a teenager',
  ];

  return (
    <div className="space-y-6">
      <KeywordList
        title="Main Suggestions"
        keywords={keywords}
      />
      <KeywordList
        title="Loading State"
        keywords={[]}
        isLoading={true}
      />
      <KeywordList
        title="Empty State"
        keywords={[]}
      />
    </div>
  );
}
