import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Index } from './pages/index';
import { About } from './pages/about/about';
import { Products } from './pages/products/products';
import { Posts } from './pages/posts/posts';
import { UserList } from './pages/user-list/user-list';
import { SinglePost } from './pages/single-post/single-post';

const routes: Routes = [
  {path:"",component:Index},
  {path:"about",component:About},
  {path:"products",component:Products},
  {path:"posts",component:Posts},
  {path:"posts/:postId",component:SinglePost},
  {path:"users",component:UserList}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
