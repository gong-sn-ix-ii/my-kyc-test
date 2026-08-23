import { Component, signal } from "@angular/core";
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonFooter, IonBackButton, IonModal, IonButtons } from "@ionic/angular";

@Component({
    selector: 'app-welcome-page',
    imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonFooter, IonBackButton, IonModal, IonButtons],
    templateUrl: './welcome-page.html',
})

export class WelcomePage {
    isModal1Open = signal(false);
    isModal2Open = signal(false);
    isModal3Open = signal(false);

    openModal1() {
        this.isModal1Open.set(true);
    }

    goToStep2() {
        this.isModal1Open.set(false);
        this.isModal2Open.set(true);
    }

    goToStep3() {
        this.isModal2Open.set(false);
        this.isModal3Open.set(true);
    }

    closeAll() {
        this.isModal1Open.set(false);
        this.isModal2Open.set(false);
        this.isModal3Open.set(false);
    }
}