import { it, expect, describe, vi, beforeEach} from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';

vi.mock('axios')

describe('PaymentSummary',()=>{
    let paymentSummary;
    let loadCart;
    let user;

    beforeEach( ()=>{
        paymentSummary = {
            "totalItems": 4,
            "productCostCents": 5365,
            "shippingCostCents": 499,
            "totalCostBeforeTaxCents": 5864,
            "taxCents": 586,
            "totalCostCents": 6450
        }
        user = userEvent.setup();
        loadCart = vi.fn();
    })

    it('Displays the correct details',()=>{
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        )
        //There are multiple ways to test text in a page as below
        expect(
            screen.getByTestId("payment-summary")
        ).toHaveTextContent('Items (4)');

        expect(
            within(screen.getByTestId('payment-summary'))
                .getByText('$53.65')
            ).toBeInTheDocument();

    })

    it('Places an order', async ()=>{
        function Location(){
            const location = useLocation();
            return <div data-testid="url-path">{location.pathname}</div>
        }

        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                <Location />
            </MemoryRouter>
        )
        const placeOrderButton = screen.getByTestId('place-order')
        await user.click(placeOrderButton);

        expect(axios.post).toHaveBeenCalled('/api/orders')
        expect(loadCart).toHaveBeenCalled();
        expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');



    })

})
