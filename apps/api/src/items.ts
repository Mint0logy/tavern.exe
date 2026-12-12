import type { Character } from "@tavern/shared"
import { Console } from "node:console"
import { randomUUID } from "node:crypto"
import { get } from "node:http"

type ItemBase = {
    name: string
    description: string
    icon: string
    rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'divine'
    kind: 'onehand' | 'twohand' | 'offhand' | 'armor' | 'ring' | 'amulet' | 'consumable'
}

type DmgTypeRange = {
    type: 'slashing' | 'piercing' | 'bludgeoning' | 'fire' | 'water' | 'nature' | 'death'
    min: number
    max: number
}

type StatToChange = {
    attribute: keyof Character['attributes']
    value: number
}

type ItemWeapon = ItemBase & {
    damage: DmgTypeRange[]
    attackAttribute: keyof Character['attributes']
    kind: 'onehand' | 'twohand'
}

type ItemArmor = ItemBase & {
    kind: 'armor'
    armor: number
}

type ItemShield = ItemBase & {
    kind: 'offhand'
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

type Item = ItemWeapon | ItemArmor | ItemShield | ItemAmulet | ItemRing | ItemConsumable

export const items: Record<string, Item> = {
        iron_sword: {
            name: 'Żelazny miecz',
            description: 'Zwykły miecz z żelaza.',
            icon: 'iron_sword',
            rarity: 'common',
            kind: 'onehand',
            attackAttribute: 'strength',
            damage: [
                { type: 'slashing', min: 2, max: 5 },
            ],
        },
        leather_armor: {
            name: 'Skórzany pancerz',
            description: 'Prosta skórzana zbroja',
            icon: 'iron_sword',
            rarity: 'common',
            kind: 'armor',
            armor: 2,
        },
        wooden_shield: {
            name: 'Drewniana Tarcza',
            description: 'Prosta drewniana tarcza, pewnie rozpadnie sie po mocniejszym ciosie',
            icon: 'iron_sword',
            rarity: 'common',
            kind: 'offhand',
            armor: 1,
        },
        iron_fire_sword: {
            name: 'Ognisty zelazny miecz',
            description: 'Zwykly zelazny miecz, ale zadje sie byc pokryty cienka warstwa plomieni',
            icon: 'iron_sword',
            rarity: 'uncommon',
            kind: 'onehand',
            attackAttribute: 'strength',
            damage:[
                {type: 'slashing', min: 2, max: 5},
                {type: 'fire', min: 1, max: 3},
            ],
        },
        ring_of_rat_strength: {
            name: 'Pierscien szczurzej sily',
            description: 'Ten pierscien zapewnie sile dorodnego szczura',
            icon: 'iron_sword',
            rarity: 'uncommon',
            kind: 'ring',
            statsChange: [
                {attribute: 'strength', value: -1}
            ]
        }
}

export const createItemInstance = (definitionId: string): ItemInstance | undefined => {
    const item = getItemDefinitionById(definitionId)
    if (item === undefined) {return undefined}
    return {id: randomUUID(),definitionId: definitionId }
} 

export type ItemInstance = {
    id: string
    definitionId: string
}

export const getItemDefinitionById = (definitionId: string): Item | undefined =>{
    if (!Object.hasOwn(items, definitionId)) { return undefined}
    return items[definitionId]
}