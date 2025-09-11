import MysticalButton from '../MysticalButton';

export default function MysticalButtonExample() {
  return (
    <div className="p-8 space-y-4 flex flex-col items-center">
      <MysticalButton onClick={() => console.log('Primary clicked')}>
        SUIVANT
      </MysticalButton>
      <MysticalButton variant="secondary" onClick={() => console.log('Secondary clicked')}>
        ← RETOUR
      </MysticalButton>
      <MysticalButton disabled onClick={() => console.log('Disabled clicked')}>
        DÉSACTIVÉ
      </MysticalButton>
    </div>
  );
}