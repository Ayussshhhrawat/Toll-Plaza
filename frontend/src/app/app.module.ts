import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { NewEntryFormComponent } from './components/new-entry-form/new-entry-form.component';
import { ViolationCountPipe, TotalRevenuePipe } from './pipes/stats.pipe';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    NewEntryFormComponent,
    ViolationCountPipe,
    TotalRevenuePipe
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
