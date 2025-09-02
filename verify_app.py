from playwright.sync_api import sync_playwright, expect
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Get the absolute path to the HTML file
        html_file = os.path.abspath('frontend/index.html')

        page.goto(f'file://{html_file}')

        # --- Test Admin Login ---
        page.get_by_label("Usuario:").fill("adm")
        page.get_by_label("Contraseña:").fill("123456789")
        page.get_by_role("button", name="Ingresar").click()

        # Verify admin controls are visible
        expect(page.locator("#admin-controls")).to_be_visible()
        expect(page.locator("#product-grid")).to_contain_text("Balón de Fútbol")

        # Take a screenshot of the admin view
        page.screenshot(path='verification_admin.png')

        # --- Test Navigation to Admin Pages ---
        page.get_by_role("button", name="Añadir Producto").click()
        expect(page.locator("h2")).to_contain_text("Añadir Nuevo Producto")
        page.screenshot(path='verification_add_product.png')

        page.get_by_role("button", name="Cancelar").click() # Go back

        page.get_by_role("button", name="Ver Informes").click()
        expect(page.locator("h2")).to_contain_text("Informe de Ventas del Día")
        page.screenshot(path='verification_reports.png')

        page.get_by_role("button", name="Volver al Inventario").click() # Go back


        # --- Test Logout ---
        page.get_by_role("button", name="Cerrar Sesión").click()
        expect(page.locator("h2")).to_contain_text("Iniciar Sesión")

        # --- Test Employee Login ---
        page.get_by_label("Usuario:").fill("kenia")
        page.get_by_label("Contraseña:").fill("123456")
        page.get_by_role("button", name="Ingresar").click()

        # Verify admin controls are NOT visible
        expect(page.locator("#admin-controls")).to_be_hidden()
        expect(page.locator("#product-grid")).to_contain_text("Zapatos de Fútbol")

        # Take a screenshot of the employee view
        page.screenshot(path='verification_employee.png')

        browser.close()

if __name__ == "__main__":
    # First, install playwright if it is not installed
    os.system("pip install playwright")
    os.system("playwright install")
    run()
