import { newId } from "../common/id.ts";
import { GameType } from "./game-type.ts";

export interface GameProps {
  id: string;
  tournamentId: string;
  name: string;
  description: string | null;
  location: string | null;
  isDone: boolean;
  gameType: GameType;
  isOrganizersParticipating: boolean;
  hasBanner: boolean;
  participants: readonly string[];
  organizers: readonly string[];
  spectators: readonly string[];
  firstPlace: readonly string[];
  secondPlace: readonly string[];
  thirdPlace: readonly string[];
}

export class Game {
  private _name: string;
  private _description: string | null;
  private _location: string | null;
  private _isDone: boolean;
  private _isOrganizersParticipating: boolean;
  private _hasBanner: boolean;
  private readonly _participants: string[];
  private readonly _organizers: string[];
  private readonly _spectators: string[];
  private _firstPlace: string[];
  private _secondPlace: string[];
  private _thirdPlace: string[];

  readonly id: string;
  readonly tournamentId: string;
  readonly gameType: GameType;

  private constructor(props: GameProps) {
    this.id = props.id;
    this.tournamentId = props.tournamentId;
    this.gameType = props.gameType;
    this._name = props.name;
    this._description = props.description;
    this._location = props.location;
    this._isDone = props.isDone;
    this._isOrganizersParticipating = props.isOrganizersParticipating;
    this._hasBanner = props.hasBanner;
    this._participants = [...props.participants];
    this._organizers = [...props.organizers];
    this._spectators = [...props.spectators];
    this._firstPlace = [...props.firstPlace];
    this._secondPlace = [...props.secondPlace];
    this._thirdPlace = [...props.thirdPlace];
  }

  get name(): string {
    return this._name;
  }
  get description(): string | null {
    return this._description;
  }
  get location(): string | null {
    return this._location;
  }
  get isDone(): boolean {
    return this._isDone;
  }
  get isOrganizersParticipating(): boolean {
    return this._isOrganizersParticipating;
  }
  get hasBanner(): boolean {
    return this._hasBanner;
  }
  get participants(): readonly string[] {
    return this._participants;
  }
  get organizers(): readonly string[] {
    return this._organizers;
  }
  get spectators(): readonly string[] {
    return this._spectators;
  }
  get firstPlace(): readonly string[] {
    return this._firstPlace;
  }
  get secondPlace(): readonly string[] {
    return this._secondPlace;
  }
  get thirdPlace(): readonly string[] {
    return this._thirdPlace;
  }

  static create(name: string, tournamentId: string, gameType: GameType = GameType.Standard): Game {
    return new Game({
      id: newId(),
      tournamentId,
      name,
      description: null,
      location: null,
      isDone: false,
      gameType,
      isOrganizersParticipating: false,
      hasBanner: false,
      participants: [],
      organizers: [],
      spectators: [],
      firstPlace: [],
      secondPlace: [],
      thirdPlace: [],
    });
  }

  // Brukes når en rad leses fra databasen
  static restore(props: GameProps): Game {
    return new Game(props);
  }

  // Legg til deltaker - duplikater ignoreres
  addParticipant(personId: string): void {
    if (!this._participants.includes(personId)) this._participants.push(personId);
  }

  // Legg til arrangør med valgfri deltakelse i spillet
  addOrganizer(personId: string, withParticipation: boolean): void {
    if (!this._organizers.includes(personId)) this._organizers.push(personId);

    if (withParticipation) this._isOrganizersParticipating = true;
  }

  // Legg til tilskuer - duplikater ignoreres
  addSpectator(personId: string): void {
    if (!this._spectators.includes(personId)) this._spectators.push(personId);
  }

  // Fullfør spillet med plasseringer; støtter ties (flere deler samme plass)
  complete(firstPlace: Iterable<string>, secondPlace: Iterable<string>, thirdPlace: Iterable<string>): void {
    this._firstPlace = [...firstPlace];
    this._secondPlace = [...secondPlace];
    this._thirdPlace = [...thirdPlace];

    this._isDone = true;
  }

  updateName(name: string): void {
    this._name = name;
  }

  setBanner(): void {
    this._hasBanner = true;
  }

  removeBanner(): void {
    this._hasBanner = false;
  }

  updateDescription(description: string | null): void {
    this._description = description;
  }

  updateLocation(location: string | null): void {
    this._location = location;
  }
}
