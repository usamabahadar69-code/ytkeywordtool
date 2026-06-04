import RelatedKeywordList from '../RelatedKeywordList';

export default function RelatedKeywordListExample() {
  const relatedBlocks = [
    {
      root: 'how to make money online',
      related: [
        'how to make money online for free',
        'how to make money online 2024',
        'how to make money online as a teenager',
      ],
    },
    {
      root: 'how to make money from home',
      related: [
        'how to make money from home without investment',
        'how to make money from home in 2024',
        'how to make money from home fast',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <RelatedKeywordList
        title="Related Keywords"
        relatedBlocks={relatedBlocks}
      />
      <RelatedKeywordList
        title="Loading State"
        relatedBlocks={[]}
        isLoading={true}
      />
    </div>
  );
}
