
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    int choice;
    double a, b, result;

    cout << "==============================\n";
    cout << "       ADVANCED CALCULATOR\n";
    cout << "==============================\n";

    do {
        cout << "\n------ MENU ------\n";
        cout << "1. Addition (+)\n";
        cout << "2. Subtraction (-)\n";
        cout << "3. Multiplication (*)\n";
        cout << "4. Division (/)\n";
        cout << "5. Modulus (%)\n";
        cout << "6. Power (a^b)\n";
        cout << "7. Square Root\n";
        cout << "8. Percentage\n";
        cout << "9. Exit\n";

        cout << "\nEnter your choice: ";
        cin >> choice;

        if (choice >= 1 && choice <= 6) {
            cout << "Enter two numbers: ";
            cin >> a >> b;
        }

        switch (choice) {

            case 1:
                result = a + b;
                cout << "Result = " << result;
                break;

            case 2:
                result = a - b;
                cout << "Result = " << result;
                break;

            case 3:
                result = a * b;
                cout << "Result = " << result;
                break;

            case 4:
                if (b != 0)
                    cout << "Result = " << a / b;
                else
                    cout << "Error: Division by zero!";
                break;

            case 5:
                if (b != 0)
                    cout << "Result = "
                         << fmod(a, b);
                else
                    cout << "Error: Modulus by zero!";
                break;

            case 6:
                cout << "Result = " << pow(a, b);
                break;

            case 7:
                cout << "Enter a number: ";
                cin >> a;

                if (a >= 0)
                    cout << "Square Root = " << sqrt(a);
                else
                    cout << "Error: Negative number!";
                break;

            case 8:
                cout << "Enter total value and percentage: ";
                cin >> a >> b;

                cout << "Percentage Value = "
                     << (a * b) / 100;
                break;

            case 9:
                cout << "Thank you for using the calculator!";
                break;

            default:
                cout << "Invalid choice! Try again.";
        }

        cout << "\n";

    } while (choice != 9);

    return 0;
}
