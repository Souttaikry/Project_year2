import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FAQ } from '../../models/team-member.model';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent implements OnInit {
  faqs: FAQ[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  expandedFAQ: number | null = null;

  constructor(private teamService: TeamService) {}

  ngOnInit() {
    this.teamService.getFAQs().subscribe(faqs => {
      this.faqs = faqs;
    });
    this.categories = ['All', ...this.teamService.getFAQCategories()];
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.expandedFAQ = null;
  }

  getFilteredFAQs(): FAQ[] {
    if (this.selectedCategory === 'All') {
      return this.faqs;
    }
    return this.faqs.filter(faq => faq.category === this.selectedCategory);
  }

  toggleFAQ(faqId: number) {
    this.expandedFAQ = this.expandedFAQ === faqId ? null : faqId;
  }
}