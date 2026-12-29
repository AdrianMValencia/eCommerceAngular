import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CartService } from '../../pages/cart/services/cart.service';

@Component({
    selector: 'app-layout',
    standalone: true,
        imports: [RouterLink, RouterOutlet],
    templateUrl: './layout.component.html',
    styleUrl: './layout.component.css'
})
export class LayoutComponent {
    cartService = inject(CartService);
}
