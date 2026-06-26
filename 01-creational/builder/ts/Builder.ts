class House {
  public walls: string = '';
  public doors: string = '';
  public windows: string = '';
  public roof: string = '';
  public garage: string = '';
}

interface HouseBuilder {
  buildWalls(): void;
  buildDoors(): void;
  buildWindows(): void;
  buildRoof(): void;
  buildGarage(): void;
  getResult(): House;
}

class ConcreteHouseBuilder implements HouseBuilder {
  private house: House;

  constructor() {
    this.house = new House();
  }

  buildWalls(): void {
    this.house.walls = 'Standard walls';
  }

  buildDoors(): void {
    this.house.doors = 'Standard doors';
  }

  buildWindows(): void {
    this.house.windows = 'Standard windows';
  }

  buildRoof(): void {
    this.house.roof = 'Standard roof';
  }

  buildGarage(): void {
    this.house.garage = 'Standard garage';
  }

  getResult(): House {
    return this.house;
  }
}

class LuxuryHouseBuilder implements HouseBuilder {
  private house: House;

  constructor() {
    this.house = new House();
  }

  buildWalls(): void {
    this.house.walls = 'Reinforced concrete walls';
  }

  buildDoors(): void {
    this.house.doors = 'Solid oak doors';
  }

  buildWindows(): void {
    this.house.windows = 'Triple-glazed windows';
  }

  buildRoof(): void {
    this.house.roof = 'Slate roof';
  }

  buildGarage(): void {
    this.house.garage = 'Heated garage';
  }

  getResult(): House {
    return this.house;
  }
}

class Director {
  private builder: HouseBuilder;

  setBuilder(builder: HouseBuilder): void {
    this.builder = builder;
  }

  constructSimpleHouse(): void {
    this.builder.buildWalls();
    this.builder.buildDoors();
    this.builder.buildWindows();
    this.builder.buildRoof();
  }

  constructLuxuryHouse(): void {
    this.builder.buildWalls();
    this.builder.buildDoors();
    this.builder.buildWindows();
    this.builder.buildRoof();
    this.builder.buildGarage();
  }
}

export { House, HouseBuilder, ConcreteHouseBuilder, LuxuryHouseBuilder, Director };
