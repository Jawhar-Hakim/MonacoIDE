import { Box, Text, Button, MenuItem, Menu } from "@chakra-ui/react";
import { LANGUAGE_VERSIONS } from "../constants";
const languages = Object.entries(LANGUAGE_VERSIONS);
const ACTIVE_COLOR = "blue.400"
const LanguageSelector = ({language,onSelect}) => {
  return (
    <Box ml={2} mb={4}>
      <Text mb={2} fontSize={"lg"}>
        Language:
      </Text>
      <Menu.Root isLazy> 
        <Menu.Trigger>
          <Button>{language}</Button>
        </Menu.Trigger>
        <Menu.Positioner>
          <Menu.Content bg="#110c1b">
            {languages.map(([lang, version]) => (
              <MenuItem key={lang}
              color={
                lang === language ? ACTIVE_COLOR : ""
              }
              bg={
                lang === language ? "gray.700" : ""
              }
              _hover={{
                color:ACTIVE_COLOR,
                bg:"gray.900"
              }}
                onClick={()=>onSelect(lang)}
              >
                {lang}
                &nbsp;
                <Text as={"span"} color={"gray.600"} fontSize={"sm"}>
                  {version}
                </Text>
              </MenuItem>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </Box>
  );
};

export default LanguageSelector;
