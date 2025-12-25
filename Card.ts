import {Utils} from "./Utils"
export class Card {

    public cardNumber: string;
    public cvc: string;
    public dataAccount: string;
     constructor() {
        this.cardNumber = this.numberCb()
        this.cvc = this.cvcNumber();
        this.dataAccount = this.generateExpirationDate();
    }

   private numberCb(): string {
    return Array.from({ length: 4 }, () =>
      Math.floor(1000 + Math.random() * 9000)
    ).join(" ");
  }

    private cvcNumber(): string {
     return Array.from({length: 3}, () => Utils.getRandomInt(0,10)).join("");
  }

    private generateExpirationDate(): string{
        const today = new Date();
        const expirationDate =new Date(today.getFullYear() + 5, today.getMonth()) //MM/AA
        return expirationDate.toLocaleDateString("fr-FR", {
            month: "2-digit",
            year: "2-digit"
        }
        )

}
}