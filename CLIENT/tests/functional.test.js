import { Selector } from 'testcafe';

fixture `Student Management System Client App`
    .page `http://127.0.0.1:8080/index.html`;

test('Can search for a student', async t => {
    const searchInput = Selector('#search');
    const tableBody = Selector('#students-body');
    const rowCount = tableBody.find('tr').count;

    // Type a known student from the DB seed "Alice Johnson"
    await t
        .typeText(searchInput, 'Alice')
        .expect(rowCount).gte(1)
        .expect(Selector('#students-body').innerText).contains('Alice Johnson');
});

test('Can create a new student', async t => {
    const nameInput = Selector('#name');
    const emailInput = Selector('#email');
    const courseSelect = Selector('#course');
    const statusSelect = Selector('#status');
    const submitBtn = Selector('#submit-btn');

    await t
        .typeText(nameInput, 'Test Student')
        .typeText(emailInput, 'test.student@example.com')
        .click(courseSelect)
        .click(courseSelect.find('option').withText('Data Science'))
        .click(statusSelect)
        .click(statusSelect.find('option').withText('Active'))
        .click(submitBtn);

    // Assert that a success message might appear or it appears in table
    const tableBody = Selector('#students-body');
    await t.expect(tableBody.innerText).contains('Test Student');
});
