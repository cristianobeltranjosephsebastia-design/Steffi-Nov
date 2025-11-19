import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Dias } from './dias/dias';
import { Order } from './order/order';
import { Grade } from './grade/grade';
import { Suscripciones } from './suscripciones/suscripciones';
import { Temperatura } from './temperatura/temperatura';
import { Usuarios } from './usuarios/usuarios';


@NgModule({
  declarations: [
    App,
    Dias,
    Order,
    Grade,
    Suscripciones,
    Temperatura,
    Usuarios,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
