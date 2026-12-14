import { fireEvent, render, screen } from '@testing-library/react';
import ServiceEditorModal from './ServiceEditorModal';

jest.mock('../../../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({}) }));
jest.mock('../../../Services/Middleware/AxiosInstance', () => ({}));

test('editing enables Save only while a valid change exists', () => {
    const service = { id: 2, name: 'SEO', description: 'Site audit' };
    render(<ServiceEditorModal open mode="edit" service={service} />);
    const save = screen.getByRole('button', { name: 'Save service' });
    expect(save).toBeDisabled();

    for (const value of [service.name, service.description]) {
        const field = screen.getByDisplayValue(value);
        fireEvent.change(field, { target: { value: value + ' updated' } });
        expect(save).toBeEnabled();
        fireEvent.change(field, { target: { value: ' ' } });
        expect(save).toBeDisabled();
        fireEvent.change(field, { target: { value } });
        expect(save).toBeDisabled();
    }
});
