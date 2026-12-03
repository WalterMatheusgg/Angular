import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { Post } from '../models/post.model';

@Injectable({ providedIn: 'root' })
export class PostService {
  private readonly http = inject(HttpClient);
  private readonly postsUrl = '/data/posts.json';

  private readonly postsRequest = this.http.get<Post[]>(this.postsUrl).pipe(
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getPosts(): Observable<Post[]> {
    return this.postsRequest;
  }
}
