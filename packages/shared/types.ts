export type CharacterKind = 'player' | 'npc'
export type SceneMode = 'dialogue' | 'event'

export type ChatMessage = {
    id: string
    content: string
    speakerId: string
}

export type Character = {
    id: string
    kind: CharacterKind
    displayName: string
    hp: number
    maxHp: number
    level: number
    experience: number
    baseAttributes: {
        strength: number
        dexterity: number
        knowledge: number
        intelligence: number
        charisma: number
        perception: number
        arcana: number
        endurance: number
    }
}

export type NpcCharacter = Character & {
    kind: 'npc'
    profile: {
        role: string
        personality: string
    }
}

export type PlayerCharacter = Character & {
    kind: 'player'
    effectiveAttributes: {
        strength: number
        dexterity: number
        knowledge: number
        intelligence: number
        charisma: number
        perception: number
        arcana: number
        endurance: number
    }
    inventoryCapacity: number
    inventory: (ItemInstance | null)[]
    equipment: Equipment

}

export type ItemInstance = {
    id: string
    definitionId: string
}

export type Equipment = {
    mainHand: ItemInstance | null
    offHand: ItemInstance | null
    armor: ItemInstance | null
    left_ring: ItemInstance | null
    right_ring: ItemInstance | null
    amulet: ItemInstance | null
}

export type Participant = {
    characterId: string
    displayName: string
    kind: CharacterKind
}

export type Run = {
    id: string
    player: PlayerCharacter
    participants: Character[]
    messages: ChatMessage[]
    sceneMode: SceneMode
}