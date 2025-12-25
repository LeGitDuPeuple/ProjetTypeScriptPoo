export class Utils {
    static getRandomInt(min:number, max:number){
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    static numberAccont(): string {
    return Array.from({ length: 2 }, () =>
      Math.floor(10000000 + Math.random() * 90000000)
    ).join(" ");
  }
}