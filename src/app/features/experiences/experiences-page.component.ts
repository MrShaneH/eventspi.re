import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type ExperienceStatus = 'Draft' | 'Planning' | 'Itinerary Ready';

interface ExperienceSummary {
  id: string;
  name: string;
  eventType: string;
  location: string;
  dateRange: string;
  status: ExperienceStatus;
  agent: string;
  focus: string;
}

interface TravelTask {
  label: string;
  detail: string;
  status: 'todo' | 'in-progress' | 'done';
}

@Component({
  selector: 'app-experiences-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiences-page.component.html',
  styleUrl: './experiences-page.component.scss'
})
export class ExperiencesPageComponent {
  private readonly mockExperiences: ExperienceSummary[] = [
    {
      id: 'exp-berlin-synthwave',
      name: 'Berlin Synthwave Weekender',
      eventType: 'Music Festival',
      location: 'Berlin, Germany',
      dateRange: 'Jun 12 – Jun 16, 2025',
      status: 'Planning',
      agent: 'Echo',
      focus: 'Secure non-stop flights with flexible return and boutique design hotel near venue.'
    },
    {
      id: 'exp-grand-slam',
      name: 'Paris Grand Slam Finals',
      eventType: 'Sports Event',
      location: 'Paris, France',
      dateRange: 'Jul 3 – Jul 7, 2025',
      status: 'Itinerary Ready',
      agent: 'Rally',
      focus: 'Prioritize early check-in and shuttle options for match days.'
    },
    {
      id: 'exp-innovation-labs',
      name: 'Innovation Labs Summit',
      eventType: 'Conference',
      location: 'Austin, USA',
      dateRange: 'Aug 21 – Aug 24, 2025',
      status: 'Draft',
      agent: 'Waypoint',
      focus: 'Assess hybrid workspaces and sustainable travel routes.'
    }
  ];

  protected readonly experiences = signal(this.mockExperiences);
  protected readonly activeExperience = computed<ExperienceSummary | undefined>(
    () => this.experiences()[0]
  );

  protected readonly travelTasks = signal<TravelTask[]>([
    {
      label: 'Event logistics',
      detail: 'Confirm VIP access package and daily agenda sync.',
      status: 'done'
    },
    {
      label: 'Travel sourcing',
      detail: 'Compare direct flights from NYC and check premium cabin upgrades.',
      status: 'in-progress'
    },
    {
      label: 'Accommodation',
      detail: 'Hold 2 boutique hotel options with late checkout.',
      status: 'in-progress'
    },
    {
      label: 'Local movement',
      detail: 'Draft metro vs. private transfer schedule for venue hops.',
      status: 'todo'
    },
    {
      label: 'Experience pack',
      detail: 'Compile dining, after-shows, and cultural add-ons.',
      status: 'todo'
    }
  ]);

  protected statusClass(status: ExperienceStatus): string {
    return status.toLowerCase().replace(/\s+/g, '-');
  }
}
