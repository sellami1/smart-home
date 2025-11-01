export class AppareilModel {
    name: string;
    status: string;  // Note: "statut" dans PDF, mais "status" dans model

    constructor(name: string, status: string) {
    this.name = name;
    this.status = status;
}
}