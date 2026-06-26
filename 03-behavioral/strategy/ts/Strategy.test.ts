import { Calculator, AddStrategy, SubtractStrategy, MultiplyStrategy } from './Strategy'

describe('Strategy Pattern', () => {
  it('should calculate using AddStrategy', () => {
    const calc = new Calculator()
    calc.setStrategy(new AddStrategy())
    expect(calc.calculate(3, 4)).toBe(7)
  })

  it('should calculate using SubtractStrategy', () => {
    const calc = new Calculator()
    calc.setStrategy(new SubtractStrategy())
    expect(calc.calculate(10, 3)).toBe(7)
  })

  it('should calculate using MultiplyStrategy', () => {
    const calc = new Calculator()
    calc.setStrategy(new MultiplyStrategy())
    expect(calc.calculate(3, 4)).toBe(12)
  })

  it('should switch strategies at runtime', () => {
    const calc = new Calculator()
    calc.setStrategy(new AddStrategy())
    expect(calc.calculate(5, 3)).toBe(8)

    calc.setStrategy(new SubtractStrategy())
    expect(calc.calculate(5, 3)).toBe(2)

    calc.setStrategy(new MultiplyStrategy())
    expect(calc.calculate(5, 3)).toBe(15)
  })
})
