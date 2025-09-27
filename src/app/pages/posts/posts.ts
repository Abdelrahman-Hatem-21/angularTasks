import { Component } from '@angular/core';
import { Global } from '../../services/global';

@Component({
  selector: 'app-posts',
  standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {
  posts:any[]=[]
  filterPosts:any[]=[]
  search=""
  constructor(public global:Global){

  }
  ngOnInit(){
    this.global.getPosts().subscribe({
      next :(res)=>{
        this.posts=res.products
        this.filterPosts=res.products
      }
    })
  }

handelSearch(){
  this.filterPosts=this.posts.filter((x:any)=>
    x.title.toLowerCase().includes(this.search.toLowerCase())
  )
}
}
