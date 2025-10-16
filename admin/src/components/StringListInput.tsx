import * as React from "react";

import { TextInput, Flex, Box, Button, IconButton, Field } from "@strapi/design-system";
import { ArrowDown, ArrowUp, Plus, Trash } from "@strapi/icons";
import { InputProps, useField } from "@strapi/strapi/admin";

import { useIntl } from "react-intl";

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ hint, disabled, labelAction, label, name, required, ...props }, forwardedRef) => {
    const { formatMessage } = useIntl();
    const field = useField(name);
    const [inputValue, setInputValue] = React.useState<string>('');
    const [items, setItems] = React.useState<string[]>([]);

    console.log('field value', field.value);

    React.useEffect(() => {
      console.log('initializing items from field value', field.value);
      if (field.value && Array.isArray(field.value)) {
        setItems(field.value);
      }
    }, []);

    React.useEffect(() => {
      field.onChange(name, items);
    }, [items]);

    const handleAdd = (): void => {
      if (inputValue.trim()) {
        setItems((prevNewItems) => [...prevNewItems, inputValue.trim()]);
        setInputValue('');
      }
    };

    const handleRemove = (index: number): void => {
      setItems((prevNewItems) => prevNewItems.filter((_, i) => i !== index));
    };

    const handleMoveUp = (index: number): void => {
      if (index === 0) return;

      setItems((prevNewItems) => {
        const newItems = [...prevNewItems];
        [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
        return newItems;
      });
    };

    const handleMoveDown = (index: number): void => {
      if (index === items.length - 1) return;

      setItems((prevNewItems) => {
        const newItems = [...prevNewItems];
        [newItems[index + 1], newItems[index]] = [newItems[index], newItems[index + 1]];
        return newItems;
      });
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAdd();
      }
    };

    return (
      <Field.Root name={name} id={name} error={field.error} hint={hint} required={required}>
        <Field.Label action={labelAction}>{label}</Field.Label>
        <Flex direction="column" alignItems="stretch" gap={2}>
          {/* List of items */}
          {items.length > 0 && (
            <Box
              padding={3}
              background="neutral100"
              borderRadius="4px"
              style={{ maxHeight: '400px', overflowY: 'auto' }}
            >
              <Flex direction="column" alignItems="stretch" gap={2}>
                {items.map((item, index) => (
                  <Flex
                    key={index}
                    gap={2}
                    alignItems="center"
                    padding={2}
                    background="neutral0"
                    borderRadius="4px"
                  >
                    <Box style={{ flex: 1, wordBreak: 'break-word' }}>
                      {item}
                    </Box>
                    <Flex gap={1}>
                      <IconButton
                        onClick={() => handleMoveUp(index)}
                        disabled={disabled || index === 0}
                        label="Move up">
                        <ArrowUp />
                      </IconButton>
                      <IconButton
                        onClick={() => handleMoveDown(index)}
                        disabled={disabled || index === items.length - 1}
                        label="Move down">
                        <ArrowDown />
                      </IconButton>
                      <IconButton
                        onClick={() => handleRemove(index)}
                        disabled={disabled}
                        label="Remove"
                      >
                        <Trash />
                      </IconButton>
                    </Flex>
                  </Flex>
                ))}

              </Flex>
            </Box>
          )}

          {items.length === 0 && (
            <Box padding={3} background="neutral100" borderRadius="4px">
              <Flex justifyContent="center">
                <Box color="neutral600">No items added yet</Box>
              </Flex>
            </Box>
          )}

          {/* Input field with Add button */}
          <Flex gap={2}>
            <Box style={{ flex: 1 }}>
              <TextInput
                placeholder="Enter a value and press Enter or click Add"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setInputValue(e.target.value)
                }
                onKeyPress={handleKeyPress}
                disabled={disabled}
                aria-label="New item input"
              />
            </Box>
            <Button
              onClick={handleAdd}
              disabled={disabled || !inputValue.trim()}
              startIcon={<Plus />}
              size="L"
            >
              Add
            </Button>
          </Flex>
        </Flex>
      </Field.Root>
    );
  });