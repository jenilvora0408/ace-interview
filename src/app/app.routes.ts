import { Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { OopsComponent } from './modules/oops/oops.component';
import { DotnetCoreComponent } from './modules/dotnet-core/dotnet-core.component';
import { SqlComponent } from './modules/sql/sql.component';
import { ArchitectureFundamentalsComponent } from './modules/architecture-fundamentals/architecture-fundamentals.component';
import { AngularComponent } from './modules/angular/angular.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'oops',
        component: OopsComponent
    },
    {
        path: 'dotnet-core',
        component: DotnetCoreComponent
    },
    {
        path: 'sql',
        component: SqlComponent
    },
    {
        path: 'angular',
        component: AngularComponent
    },
    {
        path: 'architecture-fundamentals',
        component: ArchitectureFundamentalsComponent
    }
];
