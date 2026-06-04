import SearchInput from '../SearchInput';
import { useState } from 'react';

export default function SearchInputExample() {
  const [value, setValue] = useState('how to make money');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);

  return (
    <SearchInput
      value={value}
      onChange={setValue}
      onGenerate={() => {
        console.log('Generate triggered');
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 1500);
      }}
      onExpand={() => {
        console.log('Expand triggered');
        setIsExpanding(true);
        setTimeout(() => setIsExpanding(false), 2000);
      }}
      isGenerating={isGenerating}
      isExpanding={isExpanding}
    />
  );
}
