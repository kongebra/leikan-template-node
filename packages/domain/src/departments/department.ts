import { newId } from "../common/id.ts";

export class Department {
  private constructor(
    readonly id: string,
    private _name: string,
  ) {}

  get name(): string {
    return this._name;
  }

  static create(name: string): Department {
    return new Department(newId(), name);
  }

  // Brukes når en rad leses fra databasen
  static restore(props: { id: string; name: string }): Department {
    return new Department(props.id, props.name);
  }

  rename(name: string): void {
    this._name = name;
  }
}
