import {Client} from "./Clients";
import {Compte} from "./Compte";
import {Card} from "./Card";
import {Utils} from "./Utils";

class Banque {
  public clients: Client[] = [];
   public compts: Compte[] = [];

  constructor(public name: string) {}

  ajouterClient(client: Client): Compte {
    this.clients.push(client);

    const card = new Card();
    console.log(card)

    const compte = new Compte(
      Utils.numberAccont(),
      card,
      0
    );

    this.compts.push(compte)

    return compte;
  }
}


const newBank1 = new Banque("caisse d'epargne");
console.log(newBank1)
const newClient1 = new Client("sofiane","sahraoui","cergy",1500)

newBank1.ajouterClient(newClient1);
console.log(newBank1)
console.log(newBank1)
console.log(newBank1)
