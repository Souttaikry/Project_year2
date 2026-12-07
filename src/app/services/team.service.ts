import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {  FAQ } from '../models/team-member.model';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  

  private faqs: FAQ[] = [
    
    {
      id: 2,
      question: 'តើអ្នកប្រើគ្រឿងផ្សំអ្វីខ្លះក្នុងផលិតផលរបស់អ្នក?',
      answer: 'យើងប្រើធាតុផ្សំធម្មជាតិ និងស្វ័យស្ម័គ្រប្រណីតខ្ពស់នៅពេលដែលអាចធ្វើបាន។ ផលិតផលទាំងអស់របស់យើងត្រូវបានរៀបចំដោយមិនមានប៉ារ៉ាបែន, សុលហ្វាត, និងគីមីអសុខសុវត្ថិ។ អ្នកអាចរកបញ្ជីធាតុផ្សំលម្អិតនៅលើទំព័រផលិតផលនីមួយៗ',
      category: 'Ingredients'
    },
    {
      id: 1,
      question: 'តើផលិតផលរបស់អ្នកមិនបានសាកល្បងលើសត្វទេមែនទេ?',
      answer: 'បាទ យើងធានាថា! ផលិតផលទាំងអស់របស់ Ravith Cosmetics គឺមិនបង្កហានិភ័យចំពោះសត្វ ១០០%។ យើងមិនធ្វើការសាកល្បងលើសត្វឡើយ ហើយធ្វើការជាមួយអ្នកផ្គត់ផ្គង់ដែលចែករំលែកការប្តេជ្ញាចិត្តរបស់យើងចំពោះការអនុវត្តត្រឹមត្រូវ។',
      category: 'Ethics'
    },
    
    {
      id: 4,
      question: 'តើអ្នកមានគោលការណ៍ត្រឡប់ទំនិញយ៉ាងដូចម្តេច?',
      answer: 'យើងផ្តល់ជូនគោលនយោបាយត្រឡប់ផលិតផល 30 ថ្ងៃសម្រាប់ផលិតផលដែលមិនបានបើក។ ប្រសិនបើអ្នកមិនទាក់ទាញជាមួយការទិញរបស់អ្នក អ្នកអាចត្រឡប់វា ដើម្បីទទួលបានការចោទពន្លឺ ឬជាភាសា។',
      category: 'Returns'
    },
    {
      id: 3,
      question: 'តើការដឹកជញ្ជូនយ៉ាងដូចម្តេច?',
      answer: 'ការដឹកជញ្ជូនស្តង់ដារត្រូវប្រើរយៈពេល ៣–៥ ថ្ងៃធ្វើការក្នុងសហរដ្ឋអាមេរិក។ ការដឹកជញ្ជូនបន្ទាន់ (១–២ ថ្ងៃធ្វើការ) ក៏អាចប្រើបានផងដែរ។ រយៈពេលដឹកជញ្ជូនអន្តរជាតិអាស្រ័យលើទីតាំងប្រទេស។ យើងផ្តល់ជូនការដឹកជញ្ជូនឥតគិតថ្លៃសម្រាប់ការបញ្ជាទិញលើ $50។',
      category: 'Shipping'
    },
    {
      id: 5,
      question: 'តើអ្នកផ្តល់ជាមួយគំរូទេ?',
      answer: 'បាទ! យើងផ្តល់ជាមួយទំហំគំរូសម្រាប់ផលិតផលភាគច្រើន។ អ្នកអាចទិញសេចក្តីគំរូ ឬស្នើសុំគំរូជាមួយការបញ្ជាទិញរបស់អ្នកដើម្បីព្យាយាមមុនពេលធ្វើការបញ្ជា។',
      category: 'Products'
    },
    
  ];

  

  getFAQs(): Observable<FAQ[]> {
    return new BehaviorSubject(this.faqs).asObservable();
  }

  getFAQsByCategory(category: string): Observable<FAQ[]> {
    const filtered = this.faqs.filter(faq => faq.category === category);
    return new BehaviorSubject(filtered).asObservable();
  }

  getFAQCategories(): string[] {
    return [...new Set(this.faqs.map(faq => faq.category))];
  }
}