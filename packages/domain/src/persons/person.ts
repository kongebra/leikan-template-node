import { newId } from "../common/id.ts";

export interface PersonProps {
  id: string;
  firstName: string;
  lastName: string;
  departmentId: string | null;
  hasProfileImage: boolean;
}

export class Person {
  private constructor(
    readonly id: string,
    private _firstName: string,
    private _lastName: string,
    private _departmentId: string | null,
    private _hasProfileImage: boolean,
  ) {}

  get firstName(): string {
    return this._firstName;
  }
  get lastName(): string {
    return this._lastName;
  }
  get departmentId(): string | null {
    return this._departmentId;
  }
  get hasProfileImage(): boolean {
    return this._hasProfileImage;
  }

  static create(firstName: string, lastName: string, departmentId: string | null = null): Person {
    return new Person(newId(), firstName, lastName, departmentId, false);
  }

  // Brukes når en rad leses fra databasen
  static restore(props: PersonProps): Person {
    return new Person(props.id, props.firstName, props.lastName, props.departmentId, props.hasProfileImage);
  }

  update(firstName: string, lastName: string): void {
    this._firstName = firstName;
    this._lastName = lastName;
  }

  setProfileImage(): void {
    this._hasProfileImage = true;
  }

  removeProfileImage(): void {
    this._hasProfileImage = false;
  }

  updateDepartment(departmentId: string | null): void {
    this._departmentId = departmentId;
  }
}
