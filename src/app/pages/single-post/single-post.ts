import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Global } from '../../services/global';

@Component({
  selector: 'app-single-post',
  standalone: false,
  templateUrl: './single-post.html',
  styleUrl: './single-post.css'
})
export class SinglePost {
  post:any={}
  allPosts:any[]=[]
  reviwe=false
  currentImage = ''
  constructor(public activated:ActivatedRoute,public global:Global){

  }
  ngOnInit(){
    let id=this.activated.snapshot.paramMap.get('postId')
    this.activated.paramMap.subscribe({
      next:(param)=>{
        this.global.getSinglePost(param.get("postId")).subscribe({
          next:(res)=>{
            this.post=res
            this.currentImage = this.post.images?.[0]
          }
        })
      }
    })
    this.global.getPosts().subscribe({
      next:(res)=>{
        this.allPosts=res.products
      }
    })
    
  }
handelReviwe(){
this.reviwe=!this.reviwe
}

changeImage(img: string) {
    this.currentImage = img
  }
}
