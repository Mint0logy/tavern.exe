import { randomUUID } from 'node:crypto'
import type { Character, Run, ChatMessage, PlayerCharacter } from '@tavern/shared'
import { createItemInstance } from './items.js'

export class RunStore {
    private readonly runs = new Map<string, Run>()

    createRun(): Run {
        const player: PlayerCharacter = {
            id: 'player',
            kind: 'player',
            displayName: 'Ty',
            level: 1,
            experience: 0,
            baseAttributes: {
                strength: 2,
                dexterity: 0,
                knowledge: 1,
                intelligence: 3,
                charisma: 1,
                perception: -2,
                arcana: 3,
                endurance: 0,
            },
            effectiveAttributes: {
                strength: 2,
                dexterity: 0,
                knowledge: 1,
                intelligence: 3,
                charisma: 1,
                perception: -2,
                arcana: 3,
                endurance: 0,
            },
            hp: 12,
            maxHp: 12,
            inventoryCapacity: 9,
            inventory: [
                'iron_sword',
                'leather_armor',
                'wooden_shield',
                'iron_fire_sword',
                'ring_of_rat_strength',
            ].map((definitionId) => {
                const instance = createItemInstance(definitionId)
                if (!instance) throw new Error (`Unknow item definition id, ${definitionId}`)
                return instance
            }),
            equipment: {
                mainHand: null,
                offHand: null,
                armor: null,
                left_ring: null,
                right_ring: null,
                amulet: null,
            }
        }
        
        player.inventoryCapacity = this.calculateInventoryCapacity(player.effectiveAttributes['strength'])

        const run: Run = {
            id: randomUUID(),
            player: player,
            participants: [
                player,
                {
                    id: 'innkeeper',
                    kind: 'npc',
                    displayName: 'Karczmarz',
                    hp: 40,
                    maxHp: 40,
                    level: 1,
                    experience: 0,
                    baseAttributes: {
                        strength: 4,
                        dexterity: 1,
                        knowledge: 3,
                        intelligence: 0,
                        charisma: 5,
                        perception: 2,
                        arcana: 1,
                        endurance: 2,
                    },
                },
            ],
            messages: [
                {
                    id: randomUUID(),
                    content: 'Witaj w karczmie, wędrowcze!',
                    speakerId: 'innkeeper',
                },
            ],
            sceneMode: 'dialogue',
        }

        this.runs.set(run.id, run)
        return run
    }
    
    getRun(id: string): Run | undefined {
        return this.runs.get(id)
    }

    addParticipant(runId: string, character: Character): boolean {
       const run = this.getRun(runId)
       if (!run) return false
       if (run.participants.some(participant => participant.id === character.id)) return false

       run.participants.push(character)
       return true
    }

    removeParticipant(runId: string, characterId: string): boolean {
        const run = this.getRun(runId)
        if (!run) return false 

        if (characterId === run.player.id) return false

        const participantIndex = run.participants.findIndex(participant => participant.id === characterId)

        if (participantIndex === -1) return false

        run.participants.splice(participantIndex, 1)
        return true
    }

    addMessage(runId: string, message: ChatMessage): boolean {
        const run = this.getRun(runId)
        if (!run) return false
        if (!(run.participants.some(participant => participant.id === message.speakerId))) return false

        run.messages.push(message)
        return true
    }

    calculateInventoryCapacity (strength: number): number {
        return Math.min(9, 4 + Math.max(0, strength))
    }

}