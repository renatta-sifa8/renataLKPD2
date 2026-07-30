import { Page } from "../component/page.js";

export class EskulPage extends Page {
  renderContent() {
    return `
        <main>
        <h1>Ekstrakurikuler YASOR</h1>
        <ul>
            <li>Paskibra</li>
            <li>PMR</li>
            <li>Pramuka</li>
            <li>Basket</li>
            <li>Futsal</li>
            <li>Volly</li>
        <p>ini adalah halaman untuk informasi ekstrakurikuler di SMK Yadika Soreang</p>
        </ul>
        </main>
        `;
  }
}
