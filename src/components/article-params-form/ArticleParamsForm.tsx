import { clsx } from 'clsx';
import { useState, useEffect, useRef } from 'react';
import {
  defaultArticleState,
  fontFamilyOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  fontSizeOptions,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { ArticleStateType, OptionType } from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

export const ArticleParamsForm = ({
  articleState,
  setArticleState,
}: {
  articleState: ArticleStateType;
  setArticleState: (state: ArticleStateType) => void;
}): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState<ArticleStateType>(articleState);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setFormState(articleState);
    }
  }, [isOpen, articleState]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent): void => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return (): void => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  const handleFontFamilyChange = (option: OptionType): void => {
    setFormState((prev) => ({ ...prev, fontFamilyOption: option }));
  };
  const handleFontColorChange = (option: OptionType): void => {
    setFormState((prev) => ({ ...prev, fontColor: option }));
  };
  const handleBackgroundColorChange = (option: OptionType): void => {
    setFormState((prev) => ({ ...prev, backgroundColor: option }));
  };
  const handleContentWidthChange = (option: OptionType): void => {
    setFormState((prev) => ({ ...prev, contentWidth: option }));
  };
  const handleFontSizeOptionChange = (option: OptionType): void => {
    setFormState((prev) => ({ ...prev, fontSizeOption: option }));
  };
  const handleApplyButton = (): void => {
    setArticleState(formState);
  };
  const handleResetButton = (): void => {
    setArticleState(defaultArticleState);
    setFormState(defaultArticleState);
  };

  return (
    <div ref={rootRef}>
      <ArrowButton isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
      <aside className={clsx(styles.container, { [styles.container_open]: isOpen })}>
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            handleApplyButton();
          }}
          onReset={handleResetButton}
        >
          <Text as="h2" size={31} weight={800} align="left" uppercase family="open-sans">
            Задайте параметры
          </Text>
          <Select
            options={fontFamilyOptions}
            selected={formState.fontFamilyOption}
            onChange={handleFontFamilyChange}
            title={'шрифт'}
          />
          <RadioGroup
            name={'fontSize'}
            options={fontSizeOptions}
            selected={formState.fontSizeOption}
            onChange={handleFontSizeOptionChange}
            title={'Размер шрифта'}
          />
          <Select
            options={fontColors}
            selected={formState.fontColor}
            onChange={handleFontColorChange}
            title={'цвет шрифта'}
          />
          <Separator />
          <Select
            options={backgroundColors}
            selected={formState.backgroundColor}
            onChange={handleBackgroundColorChange}
            title={'цвет фона'}
          />
          <Select
            options={contentWidthArr}
            selected={formState.contentWidth}
            onChange={handleContentWidthChange}
            title={'ширина контента'}
          />
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
