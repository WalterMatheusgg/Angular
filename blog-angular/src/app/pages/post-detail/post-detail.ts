import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PostCard } from '../../components/post-card/post-card';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [RouterLink, PostCard],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss'
})
export class PostDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly postService = inject(PostService);

  readonly posts = toSignal(this.postService.getPosts(), { initialValue: [] as Post[] });
  readonly slug = toSignal(
    this.route.paramMap.pipe(map(params => params.get('slug') ?? '')),
    { initialValue: '' }
  );
  readonly post = computed(() => this.posts().find(item => item.slug === this.slug()));
  readonly relatedPosts = computed(() => {
    const current = this.post();
    return current
      ? this.posts().filter(item => item.slug !== current.slug && item.category === current.category).slice(0, 2)
      : [];
  });
}
