import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FeaturedPost } from '../../components/featured-post/featured-post';
import { PostCard } from '../../components/post-card/post-card';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FeaturedPost, PostCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  private readonly postService = inject(PostService);
  readonly posts = toSignal(this.postService.getPosts(), { initialValue: [] as Post[] });
  readonly featuredPost = computed(() => this.posts().find(post => post.featured));
  readonly categories = computed(() => ['Todas', ...new Set(this.posts().map(post => post.category))]);
  readonly searchTerm = signal('');
  readonly selectedCategory = signal('Todas');

  readonly filteredPosts = computed(() => {
    const term = this.searchTerm().trim().toLocaleLowerCase('pt-BR');
    const category = this.selectedCategory();
    return this.posts().filter(post => {
      const matchesCategory = category === 'Todas' || post.category === category;
      const searchable = `${post.title} ${post.excerpt} ${post.category}`.toLocaleLowerCase('pt-BR');
      return !post.featured && matchesCategory && (!term || searchable.includes(term));
    });
  });

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }
}
