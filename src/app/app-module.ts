import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './shared/navbar/navbar';
import { Index } from './pages/index/index';
import { Posts } from './pages/posts/posts';
import { Products } from './pages/products/products';
import { About } from './pages/about/about';
import { Card } from './components/card/card';
import { FormsModule } from '@angular/forms';
import { UserForm } from './components/user-form/user-form';
import { UserList } from './pages/user-list/user-list';
import { provideHttpClient } from '@angular/common/http';
import { SinglePost } from './pages/single-post/single-post';

@NgModule({
  declarations: [
    App,
    Navbar,
    Index,
    Posts,
    Products,
    About,
    Card,
    UserForm,
    UserList,
    SinglePost
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
