import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { CodeBlockComponent } from '../../shared/components/code-block/code-block.component';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-angular',
  standalone: true,
  imports: [CodeBlockComponent],
  templateUrl: './angular.component.html',
  styleUrl: './angular.component.scss'
})
export class AngularComponent implements OnInit {
  @ViewChild('contentContainer') contentContainer!: ElementRef;

  @ViewChild('q1') q1!: ElementRef;
  @ViewChild('q2') q2!: ElementRef;
  @ViewChild('q3') q3!: ElementRef;
  @ViewChild('q4') q4!: ElementRef;
  @ViewChild('q5') q5!: ElementRef;
  @ViewChild('q6') q6!: ElementRef;
  @ViewChild('q7') q7!: ElementRef;
  @ViewChild('q8') q8!: ElementRef;
  @ViewChild('q9') q9!: ElementRef;
  @ViewChild('q10') q10!: ElementRef;
  @ViewChild('q11') q11!: ElementRef;
  @ViewChild('q12') q12!: ElementRef;
  @ViewChild('q13') q13!: ElementRef;
  @ViewChild('q14') q14!: ElementRef;
  @ViewChild('q15') q15!: ElementRef;
  @ViewChild('q16') q16!: ElementRef;
  @ViewChild('q17') q17!: ElementRef;
  @ViewChild('q18') q18!: ElementRef;
  @ViewChild('q19') q19!: ElementRef;
  @ViewChild('q20') q20!: ElementRef;
  @ViewChild('q21') q21!: ElementRef;
  @ViewChild('q22') q22!: ElementRef;
  @ViewChild('q23') q23!: ElementRef;
  @ViewChild('q24') q24!: ElementRef;
  @ViewChild('q25') q25!: ElementRef;
  @ViewChild('q26') q26!: ElementRef;
  @ViewChild('q27') q27!: ElementRef;

  isMobileNavOpen: boolean = false;
  searchQuery: string = '';

  questions: Array<{ id: string; title: string }> = [
    { id: 'q1', title: '1. What is a Component in Angular, and what are Standalone Components?' },
    { id: 'q2', title: '2. What is the difference between Interpolation {{ }} and Property Binding [ ]?' },
    { id: 'q3', title: '3. How does Two-Way Data Binding work in Angular?' },
    { id: 'q4', title: '4. What is the difference between Structural and Attribute Directives?' },
    { id: 'q5', title: '5. Why do we use trackBy in *ngFor (or track in @for)?' },
    { id: 'q6', title: '6. Lazy Loading vs. Eager Loading (.NET Core Web API + Angular)' },
    { id: 'q7', title: '7. Using Property Binding [ ] to Pass Objects to a Child Component' },
    { id: 'q8', title: '8. How do components communicate with each other in Angular?' },
    { id: 'q9', title: '9. What is the difference between constructor and ngOnInit?' },
    { id: 'q10', title: '10. When does ngOnChanges run, and what does SimpleChanges give you?' },
    { id: 'q11', title: '11. What is the difference between ngOnInit and ngAfterViewInit?' },
    { id: 'q12', title: '12. Why is ngOnDestroy important in Angular applications?' },
    { id: 'q13', title: '13. What is a Service in Angular, and why do we use it?' },
    { id: 'q14', title: '14. What is Dependency Injection (DI) in Angular, and how does it work?' },
    { id: 'q15', title: "15. What does providedIn: 'root' mean? What happens if you provide a service in a component's providers array instead?" },
    { id: 'q16', title: '16. What is the difference between constructor injection and the inject() function?' },
    { id: 'q17', title: "17. How does Angular's Hierarchical Injector resolve a dependency?" },
    { id: 'q18', title: '18. How does routing work in Angular, and what is <router-outlet>?' },
    { id: 'q19', title: '19. What is the difference between routerLink and Router.navigate()?' },
    { id: 'q20', title: '20. How do you read route parameters and query parameters in Angular? When do you use snapshot vs. Observable?' },
    { id: 'q21', title: '21. What are Route Guards in Angular, and what are Functional Guards?' },
    { id: 'q22', title: '22. What is the wildcard route **, and why must it be placed last?' },
    { id: 'q23', title: '23. What is the difference between an Observable and a Promise?' },
    { id: 'q24', title: '24. What is the difference between a Subject and a BehaviorSubject?' },
    { id: 'q25', title: '25. How do you prevent memory leaks when subscribing to Observables in Angular?' },
    { id: 'q26', title: '26. What are HTTP Interceptors, and how do you use them in a .NET + Angular app?' },
    { id: 'q27', title: '27. What is the difference between Template-Driven Forms and Reactive Forms? Which do you prefer?' }
  ];

  filteredQuestions: Array<{ id: string; title: string }> = [];

  componentCode: string = `@Component({
  selector: 'app-user-card',
  standalone: true, // Modern Angular: no NgModule needed!
  imports: [CommonModule, FormsModule],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
  userName = 'Rahul';
  isSaved = false;

  saveUser() {
    this.isSaved = true;
  }
}`;

  dataBindingCode: string = `<h2>Welcome, {{ userName }}</h2>

<input [(ngModel)]="userName" placeholder="Edit name" />

<button [disabled]="isSaved" (click)="saveUser()">Save</button>`;

  controlFlowCode: string = `@if (isLoggedIn) {
  <p>Dashboard</p>
} @else {
  <p>Please log in</p>
}

@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
}`;

  angularEagerRouteCode: string = `// app.routes.ts (Eager)
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent }
];`;

  angularLazyRouteCode: string = `// app.routes.ts (Lazy)
export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.routes')
        .then(m => m.ADMIN_ROUTES)
  }
];`;

  efCoreEagerCode: string = `// Eager Loading with Include
var orders = await _context.Orders
    .Include(o => o.Customer)
    .Include(o => o.OrderItems)
        .ThenInclude(i => i.Product)
    .AsNoTracking()
    .ToListAsync();

// Enterprise Best Practice: Projection (only fetches needed columns)
var orderDtos = await _context.Orders
    .Select(o => new OrderDto
    {
        Id = o.Id,
        CustomerName = o.Customer.Name,
        ItemCount = o.OrderItems.Count
    })
    .ToListAsync();`;

  efCoreLazyCode: string = `// Entity
public class Order
{
    public int Id { get; set; }
    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
}`;

  employeeModelCode: string = `// models/employee.model.ts
export interface Employee {
  id: number;
  name: string;
  role: string;
  isActive: boolean;
}`;

  employeeCardChildCode: string = `// employee-card.component.ts
import { Component, Input } from '@angular/core';
import { Employee } from '../models/employee.model';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  template: \`
    <div class="card p-3">
      <h5>{{ employee.name }}</h5>
      <p>Role: {{ employee.role }}</p>
      <span>Status: {{ employee.isActive ? 'Active' : 'Inactive' }}</span>
    </div>
  \`
})
export class EmployeeCardComponent {
  // 'required: true' ensures Angular warns at compile time if parent forgets to pass it
  @Input({ required: true }) employee!: Employee;
}`;

  employeeListParentCode: string = `// employee-list.component.ts
import { Component } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeCardComponent } from './employee-card.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [EmployeeCardComponent],
  template: \`
    <!-- Passing a single object -->
    <app-employee-card [employee]="leadDeveloper"></app-employee-card>

    <!-- Passing objects inside a loop -->
    @for (emp of employees; track emp.id) {
      <app-employee-card [employee]="emp"></app-employee-card>
    }
  \`
})
export class EmployeeListComponent {
  leadDeveloper: Employee = {
    id: 1,
    name: 'Priya Sharma',
    role: 'Tech Lead',
    isActive: true
  };

  employees: Employee[] = [
    { id: 2, name: 'Rahul Verma', role: 'Full Stack Dev', isActive: true },
    { id: 3, name: 'Ankit Patel', role: 'QA Engineer', isActive: false }
  ];
}`;

  childInputOutputCode: string = `// child.component.ts
@Component({
  selector: 'app-delete-btn',
  standalone: true,
  template: \`<button (click)="onDelete()">Delete {{ itemName }}</button>\`
})
export class DeleteBtnComponent {
  @Input() itemName = '';
  @Output() deleted = new EventEmitter<string>();

  onDelete() {
    this.deleted.emit(this.itemName); // Sends event up to parent
  }
}`;

  parentInputOutputCode: string = `<!-- parent.component.html -->
<app-delete-btn
  [itemName]="'Invoice #101'"
  (deleted)="handleDelete($event)">
</app-delete-btn>`;

  sharedServiceStateCode: string = `// user-state.service.ts
@Injectable({ providedIn: 'root' })
export class UserStateService {
  private userNameSource = new BehaviorSubject<string>('Guest');
  userName$ = this.userNameSource.asObservable();

  setUserName(name: string) {
    this.userNameSource.next(name);
  }
}`;

  lifecycleHooksCode: string = `export class ProfileComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('nameInput') nameInput!: ElementRef;
  private sub!: Subscription;

  constructor(private userService: UserService) {} // Only DI here

  ngOnInit() {
    this.sub = this.userService.getProfile().subscribe(); // API call
  }

  ngAfterViewInit() {
    this.nameInput.nativeElement.focus(); // @ViewChild is ready now
  }

  ngOnDestroy() {
    this.sub.unsubscribe(); // Cleanup
  }
}`;

  serviceExampleCode: string = `// user.service.ts
@Injectable({
  providedIn: 'root' // Available everywhere as a single shared instance
})
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<User[]>('/api/users');
  }
}`;

  constructorInjectionCode: string = `// Classic Constructor Injection
export class UserListComponent implements OnInit {
  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe();
  }
}`;

  injectFnCode: string = `export class UserListComponent {
  private userService = inject(UserService);
}`;

  routingConfigCode: string = `// app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'users/:id', component: UserDetailComponent }, // Dynamic route param
  {
    path: 'admin',
    canActivate: [authGuard], // Protected route
    loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent)
  },
  { path: '**', component: NotFoundComponent } // Wildcard 404 (must be last!)
];`;

  activatedRouteCode: string = `export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);

  ngOnInit() {
    // 1. Snapshot: quick, reads once (use when component is recreated on each visit)
    const id = this.route.snapshot.paramMap.get('id');

    // 2. Observable: reacts if URL param changes while staying on the SAME component
    this.route.paramMap.subscribe(params => {
      const userId = params.get('id');
    });

    // Query params (?role=admin)
    const role = this.route.snapshot.queryParamMap.get('role');
  }
}`;

  functionalGuardCode: string = `// auth.guard.ts
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};`;

  httpClientServiceCode: string = `// employee.service.ts
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:5001/api/employees';

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  create(emp: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, emp);
  }
}`;

  authInterceptorCode: string = `// auth.interceptor.ts (Modern Functional Interceptor)
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
    : req;

  return next(authReq);
};`;

  reactiveFormCode: string = `// Reactive Form Example
export class LoginComponent {
  private fb = inject(FormBuilder);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    }
  }
}`;

  constructor(private seo: SeoService) {
    this.filteredQuestions = [...this.questions];
  }

  ngOnInit(): void {
    this.seo.updatePageSeo({
      title: 'Angular Interview Questions and Answers | Ace Interview',
      description: 'Angular interview questions and foundational explanations covering Components, Standalone Components, Templates, Data Binding, Directives, and Control Flow.',
      keywords: 'angular interview questions, standalone components, angular data binding, interpolation vs property binding, two-way data binding, structural vs attribute directives, trackBy',
      url: '/angular',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is a Component in Angular, and what are Standalone Components?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A component is the basic UI building block in Angular. It combines an HTML template, component-scoped styles, and a TypeScript class decorated with @Component. Traditionally, components had to be declared in an NgModule, but with Standalone Components, a component manages its own dependencies directly via its imports array. This removes boilerplate and makes lazy loading much cleaner.'
            }
          },
          {
            '@type': 'Question',
            name: 'What is the difference between Interpolation {{ }} and Property Binding [ ]?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Both are one-way bindings from TypeScript to the template. Interpolation {{ }} converts the value into a string and is mainly used to display text between HTML tags. Property binding [ ] binds directly to a DOM element's property and preserves the actual data type—so for booleans like [disabled]='isSaved' or passing objects to child components, we use property binding."
            }
          },
          {
            '@type': 'Question',
            name: 'How does Two-Way Data Binding work in Angular?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Two-way data binding keeps the TypeScript model and the HTML view synchronized automatically—if the user types in an input, the property updates, and if the code changes the property, the input updates. Angular achieves this with the banana-in-a-box syntax [(ngModel)], which is syntactic sugar combining property binding [ngModel] and event binding (ngModelChange).'
            }
          },
          {
            '@type': 'Question',
            name: 'What is the difference between Structural and Attribute Directives?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Structural directives change the DOM layout by adding or removing elements—for example *ngIf and *ngFor, or the newer @if and @for blocks. Attribute directives only change the appearance or behavior of an existing element without removing it from the DOM, such as ngClass and ngStyle.'
            }
          },
          {
            '@type': 'Question',
            name: 'Why do we use trackBy in *ngFor (or track in @for)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Without tracking, if an array updates, Angular may destroy and re-create all DOM nodes in the list, which hurts performance and loses input focus or scroll state. Using trackBy—or the mandatory track expression in @for—gives Angular a unique key like item.id so it only updates or moves the specific items that actually changed.'
            }
          }
        ]
      }
    });
  }

  toggleMobileNav(): void {
    this.isMobileNavOpen = !this.isMobileNavOpen;
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value.toLowerCase().trim();
    this.searchQuery = query;
    if (!query) {
      this.filteredQuestions = [...this.questions];
    } else {
      this.filteredQuestions = this.questions.filter(q =>
        q.title.toLowerCase().includes(query)
      );
    }
  }

  scrollToQuestion(id: string): void {
    this.isMobileNavOpen = false;
    const questionMap: { [key: string]: ElementRef } = {
      q1: this.q1,
      q2: this.q2,
      q3: this.q3,
      q4: this.q4,
      q5: this.q5,
      q6: this.q6,
      q7: this.q7,
      q8: this.q8,
      q9: this.q9,
      q10: this.q10,
      q11: this.q11,
      q12: this.q12,
      q13: this.q13,
      q14: this.q14,
      q15: this.q15,
      q16: this.q16,
      q17: this.q17,
      q18: this.q18,
      q19: this.q19,
      q20: this.q20,
      q21: this.q21,
      q22: this.q22,
      q23: this.q23,
      q24: this.q24,
      q25: this.q25,
      q26: this.q26,
      q27: this.q27
    };

    const target = questionMap[id];
    if (target) {
      if (window.innerWidth < 992) {
        target.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (this.contentContainer) {
        const container = this.contentContainer.nativeElement;
        const targetElement = target.nativeElement;
        const offsetTop = targetElement.offsetTop;
        container.scrollTo({ top: offsetTop - 15, behavior: 'smooth' });
      }
    }
  }
}
