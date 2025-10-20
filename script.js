


// script.js
// This file wires the UI controls to CSS variables and inline styles so the
// "Visualization" section updates live as the user changes colors, font size,
// and text style (bold/italic).

// Query important controls and visual elements from the DOM.
// - colorInputs: the two color pickers under the .colors container
// - rangeInput / numberInput: two controls that both change the same "width"
//   (used here as the font-size value). They are kept in sync.
// - checkboxInputs: controls for toggling bold and italic
// - textElements: the elements whose style we update in the visualization
const colorInputs = document.querySelectorAll('.colors input[type="color"]');
const rangeInput = document.getElementById('width');
const numberInput = document.getElementById('width_value');
const checkboxInputs = document.querySelectorAll('.text_controller input[type="checkbox"]');
const textElements = document.querySelectorAll('.visualization .text');


// setCSSVariable(name, value)
// A tiny helper to set a CSS custom property (variable) on :root.
// name should include the leading `--`, for example "--background".
function setCSSVariable(name, value) {
    document.documentElement.style.setProperty(name, value);
}


// handleColorChange(event)
// When a color picker changes, map the input name (bg_color or text_color)
// to the corresponding CSS variable used by style.css and update it.
function handleColorChange(e) {
    const el = e.target;
    if (el.name === 'bg_color') {
        // background color for the .bg container
        setCSSVariable('--background', el.value);
    } else if (el.name === 'text_color') {
        // color used for the .text elements
        setCSSVariable('--color', el.value);
    } else {
        // fallback: set a variable that matches the input name
        setCSSVariable(`--${el.name}`, el.value);
    }
}


// handleSizeChange(event)
// Keep the range and number input values in sync and set the
// --font-size CSS variable. The inputs include a `data-sizing` attribute
// (e.g. "px") so the final value becomes something like "36px".
function handleSizeChange(e) {
    const el = e.target;
    const suffix = el.dataset.sizing || '';

    // Update the CSS variable used for font size in style.css
    setCSSVariable('--font-size', el.value + suffix);

    // If the user changed the range, update the number box and vice versa.
    if (el === rangeInput && numberInput) numberInput.value = el.value;
    if (el === numberInput && rangeInput) rangeInput.value = el.value;
}


// handleCheckboxChange(event)
// Toggle inline styles on the visualization text elements. We use inline
// styles here for simplicity — an alternative would be to toggle classes.
function handleCheckboxChange(e) {
    const el = e.target;
    if (el.name === 'bold') {
        textElements.forEach(node => (node.style.fontWeight = el.checked ? '700' : 'normal'));
    } else if (el.name === 'italic') {
        textElements.forEach(node => (node.style.fontStyle = el.checked ? 'italic' : 'normal'));
    }
}


// Attach event listeners. Use 'input' for continuous updates on sliders and
// color pickers, and 'change' for checkboxes.
colorInputs.forEach(input => input.addEventListener('input', handleColorChange));
if (rangeInput) rangeInput.addEventListener('input', handleSizeChange);
if (numberInput) numberInput.addEventListener('input', handleSizeChange);
checkboxInputs.forEach(cb => cb.addEventListener('change', handleCheckboxChange));


// Initialize styles from the controls' current values so the page reflects
// the controls immediately on load (useful if inputs have non-default values).
colorInputs.forEach(input => handleColorChange({ target: input }));
if (rangeInput) handleSizeChange({ target: rangeInput });
checkboxInputs.forEach(cb => handleCheckboxChange({ target: cb }));