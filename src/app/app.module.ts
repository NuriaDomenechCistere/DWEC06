// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// IMPORTANTE: Importar desde app.routing.ts
import { routing, appRoutingProviders } from './app.routing';

import { AppComponent } from './app.component';
import { BienvenidaComponent } from './bienvenida/bienvenida.component';
import { PalabraComponent } from './palabra/palabra.component';
import { ListadoComponent } from './listado/listado.component';

@NgModule({
  declarations: [
    AppComponent,
    BienvenidaComponent,
    PalabraComponent,
    ListadoComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    routing  // ← Importar routing (no AppRoutingModule)
  ],
  providers: [
    appRoutingProviders  // ← Añadir los providers
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }