import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-featured-post',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './featured-post.html',
  styleUrl: './featured-post.scss'
})
export class FeaturedPost {
  post = input.required<Post>();
}
