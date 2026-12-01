type ItemBase = {
    id: string
    name: string
    description: string
    icon: string
    rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'divine'
    kind: 'onehand' | 'twohand' | 'offhand' | 'armor' | 'ring' | 'amulet' | 'consumable'
}

type DmgTypeRange = {
    type: 'slashing' | 'piercing' | 'bludgeoning'
    min: number
    max: number
}

type StatToChange = {
    attribute: string
    value: number
}

type ItemWeapon = ItemBase & {
    damage: DmgTypeRange[]
}

type ItemArmor = ItemBase & {
    kind: 'armor'
    armor: number
}

type ItemRing = ItemBase & {
    kind: 'ring'
    statsChange: StatToChange[]
}

type ItemAmulet = ItemBase & {
    kind: 'amulet'
    statsChange: StatToChange[]
}

type ItemConsumable = ItemBase & {
    kind: 'consumable'
    effect: string
}

const items: Record<string, ItemWeapon | ItemArmor | ItemAmulet | ItemRing | ItemConsumable> = {
        iron_sword: {
            id: 'iron_sword',
            name: 'Żelazny miecz',
            description: 'Zwykły miecz z żelaza.',
            icon: 'iron_sword',
            rarity: 'common',
            kind: 'onehand',
            damage: [
                { type: 'slashing', min: 2, max: 5 },
            ],
        },
        lether_armor: {
            id: 'lether_armor',
            name: 'Skórzany pancerz',
            description: 'Prosta skórzana zbroja',
            icon: 'iron_sword',
            rarity: 'common',
            kind: 'armor',
            armor: 2,
        },
}