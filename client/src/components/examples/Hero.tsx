import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero 
      onSearch={(gameName, tagLine) => {
        console.log('Search triggered:', gameName, tagLine);
      }} 
    />
  );
}
