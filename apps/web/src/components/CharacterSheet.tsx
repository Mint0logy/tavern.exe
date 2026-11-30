import type { Character } from '@tavern/shared'
import styled from 'styled-components'
import avatar from '../assets/character_avater_temp.png'

type CharacterSheetProps = {
    character: Character
}


const CharacterSheet = ({ character }: CharacterSheetProps) => {
  const attributes = [
    { name: 'Siła', value: 3 },
    { name: 'Zręczność', value: 2 },
    { name: 'Wytrzymałość', value: 1 },
    { name: 'Spostrzegawczość', value: 2 },
    { name: 'Charyzma', value: 0 },
    { name: 'Wiedza', value: 5 },
    { name: 'Inteligencja', value: 2 },
    { name: 'Arkana', value: 1 }
  ]

  const hpPercentage = character.maxHp > 0
    ? Math.min(100, Math.max(0, character.hp / character.maxHp * 100))
    : 0

  return (
    <SheetFrame aria-label="Character Sheet section">

      <CharacterBio>
        <h1>{character.displayName}</h1>
        <img src={avatar} alt="Player character avatar" />
        <span>Poziom {character.level}</span>
      </CharacterBio>

      <StatsSection>
        <StatHeader>Statystyki</StatHeader>

        <HpBar
          role="progressbar"
          aria-label="Zdrowie postaci"
          aria-valuenow={character.hp}
          aria-valuemin={0}
          aria-valuemax={character.maxHp}
        >
          <HpFill $percentage={hpPercentage} />
        </HpBar>

        <HpInfo>
          HP {character.hp} / {character.maxHp}
        </HpInfo>

        <Stats>
          {attributes.map(attribute => (
            <Stat key={attribute.name}>
              <dt>{attribute.name}</dt>
              <dd>{attribute.value}</dd>
            </Stat>
          ))}
        </Stats>
      </StatsSection>

      <InventorySection>
        <h2>EQ</h2>

        <Inventory $columns={2}>
          {Array.from({ length: 6 }, (_, index) => (
            <InventorySlot key={index} />
          ))}
        </Inventory>
      </InventorySection>

      <InventorySection>
        <h2>Plecak</h2>

        <Inventory $columns={3}>
          {Array.from({ length: 9 }, (_, index) => (
            <InventorySlot key={index} />
          ))}
        </Inventory>
      </InventorySection>

    </SheetFrame>
  )
}

export default CharacterSheet

const SheetFrame = styled.section`
  display: grid;

  grid-template-columns:
    minmax(0, 0.9fr)
    minmax(0, 1.8fr)
    max-content
    max-content;

  align-items: start;
  gap: clamp(0.75rem, 1.5vw, 1.5rem);

  width: 100%;
  min-width: 0;
  flex: 0 0 auto;

  padding: clamp(0.75rem, 1.5vw, 1.25rem);

  background-color: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
  border-radius: 0.75rem;

  @media (max-width: 64rem) {
    grid-template-columns:
      minmax(0, 1fr)
      minmax(0, 2fr);

    justify-items: stretch;
  }

  @media (max-width: 36rem) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
  }
`

const CharacterBio = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  min-width: 0;

  h1 {
    margin: 0;

    color: var(--color-text);
    font-size: 0.95rem;
    font-weight: 600;
    text-align: center;
    overflow-wrap: anywhere;
  }

  img {
    display: block;

    width: clamp(5.5rem, 10vw, 8rem);
    max-width: 100%;
    aspect-ratio: 1;
    height: auto;

    object-fit: cover;
    object-position: center;

    border-radius: 0.5rem;
  }

  span {
    color: var(--color-accent);
    font-size: 0.8rem;
    font-weight: 500;
  }
`

const StatsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  width: 100%;
  min-width: 0;
`

const StatHeader = styled.h2`
  margin: 0;

  color: var(--color-text);
  font-size: 0.95rem;
  font-weight: 600;
`

const HpBar = styled.div`
  width: 100%;
  height: 0.55rem;

  overflow: hidden;

  background-color: var(--color-border);
  border-radius: 999rem;
`

const HpFill = styled.div<{ $percentage: number }>`
  width: ${props => props.$percentage}%;
  height: 100%;

  background-color: var(--color-accent);
  border-radius: inherit;

  transition: width 0.3s ease;
`

const HpInfo = styled.span`
  color: var(--color-text);
  font-size: 0.8rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
`

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 0.75rem 1.25rem;
  margin: 0;
  padding-top: 0.5rem;

  min-width: 0;

  @media (max-width: 36rem) {
    width: 100%;
  }
`

const Stat = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  min-width: 0;

  dt {
    color: var(--color-muted);
    font-size: 0.75rem;
  }

  dd {
    margin: 0;

    color: var(--color-text);
    font-size: 0.8rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`

const InventorySection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;

  width: 100%;
  min-width: 0;

  h2 {
    margin: 0;

    color: var(--color-text);
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
  }

  @media (max-width: 36rem) {
    width: max-content;
    max-width: 100%;
  }
`

const Inventory = styled.div<{ $columns: number }>`
  --slot-size: clamp(2rem, 2.8vw, 3rem);

  display: grid;

  grid-template-columns:
    repeat(${props => props.$columns}, var(--slot-size));

  grid-template-rows: repeat(3, var(--slot-size));

  gap: 0.375rem;

  @media (max-width: 64rem) {
    --slot-size: clamp(2rem, 5vw, 3rem);
  }
`

const InventorySlot = styled.div`
  width: 100%;
  aspect-ratio: 1;

  background-color: var(--color-background);
  border: 0.0625rem solid var(--color-border);
  border-radius: 0.35rem;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: var(--color-accent);
    background-color: var(--color-surface);
  }
`