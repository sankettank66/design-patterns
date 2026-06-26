import { Director, ConcreteHouseBuilder, LuxuryHouseBuilder } from './Builder';

describe('Builder Pattern - Simple House', () => {
  it('should build a simple house with basic parts', () => {
    const director = new Director();
    const builder = new ConcreteHouseBuilder();
    director.setBuilder(builder);
    director.constructSimpleHouse();
    const house = builder.getResult();

    expect(house.walls).toBe('Standard walls');
    expect(house.doors).toBe('Standard doors');
    expect(house.windows).toBe('Standard windows');
    expect(house.roof).toBe('Standard roof');
    expect(house.garage).toBe('');
  });
});

describe('Builder Pattern - Luxury House', () => {
  it('should build a luxury house with premium parts and garage', () => {
    const director = new Director();
    const builder = new LuxuryHouseBuilder();
    director.setBuilder(builder);
    director.constructLuxuryHouse();
    const house = builder.getResult();

    expect(house.walls).toBe('Reinforced concrete walls');
    expect(house.doors).toBe('Solid oak doors');
    expect(house.windows).toBe('Triple-glazed windows');
    expect(house.roof).toBe('Slate roof');
    expect(house.garage).toBe('Heated garage');
  });
});
