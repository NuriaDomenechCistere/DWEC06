import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { BienvenidaComponent } from "./bienvenida/bienvenida.component";
import { ListadoComponent } from "./listado/listado.component";
import { PalabraComponent } from "./palabra/palabra.component";

const appRoutes: Routes = [ 
    {path: '', component: BienvenidaComponent},
    {path: 'listado', component: ListadoComponent},
    {path: 'listado/:nombre', component: ListadoComponent},
    {path: 'palabra', component: PalabraComponent},
    {path: '**', component: BienvenidaComponent}
];

export const appRoutingProviders: any[] = [];
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);