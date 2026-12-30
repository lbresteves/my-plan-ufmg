import { Download } from 'lucide-react';
import { recordsToCsv, subjectsToCsv, toBackup, toRecordsTemplate, useCourseStore } from '@features/Course';
import { Button, Card, ConfirmDialog, Typography, ViewContent } from '@shared/components';
import { downloadFile } from '@shared/utils';
import { useImport } from '../hooks/useImport';
import { importBackup, importOfferings, importRecords, importSubjects, previewSeed } from '../utils/importers';
import { FileButton } from './FileButton';

const CSV_TYPE = 'text/csv;charset=utf-8';

export const SettingsTabData = () => {
  const { data, lastBackupAt, markBackup } = useCourseStore();
  const { preview, setPreview, error, read, confirm } = useImport();

  const handleBackup = () => {
    downloadFile(`my-plan-${new Date().toISOString().slice(0, 10)}.json`, toBackup(data), 'application/json');
    markBackup();
  };

  return (
    <ViewContent gap={4}>
      {error && (
        <Typography color="destructive" role="alert">
          {error}
        </Typography>
      )}
      <Card className="gap-4">
        <ViewContent gap={1}>
          <Typography variant="subtitle">Backup completo</Typography>
          <Typography color="muted">
            Tudo fica salvo só neste navegador. Se você limpar os dados dele, o plano some: baixe o backup de vez em
            quando.
          </Typography>
          <Typography color="muted">
            Último backup: {lastBackupAt ? new Date(lastBackupAt).toLocaleString('pt-BR') : 'nenhum ainda'}
          </Typography>
        </ViewContent>
        <ViewContent flexRow wrap gap={3}>
          <Button onClick={handleBackup}>
            <Download /> Baixar backup
          </Button>
          <FileButton label="Restaurar backup" accept=".json" onSelect={(file) => read(file, importBackup)} />
        </ViewContent>
      </Card>
      <Card className="gap-4">
        <ViewContent gap={1}>
          <Typography variant="subtitle">Começar com a planilha modelo</Typography>
          <Typography color="muted">
            1. Baixe o modelo e abra no Excel ou no Google Planilhas. Ele já traz as matérias do curso.
          </Typography>
          <Typography color="muted">
            2. Preencha semestre (2027/1), situação e nota só do que você fez ou quer planejar. O resto pode ficar em
            branco.
          </Typography>
          <Typography color="muted">
            3. Situações: aprovada, reprovada, dispensada, trancada, cursando ou planejada. Fez a matéria mais de uma
            vez? Repita a linha.
          </Typography>
          <Typography color="muted">4. Salve como CSV e importe aqui.</Typography>
        </ViewContent>
        <ViewContent flexRow wrap gap={3}>
          <Button
            variant="outline"
            onClick={() => downloadFile('modelo-historico.csv', toRecordsTemplate(data.subjects), CSV_TYPE)}
          >
            <Download /> Baixar modelo
          </Button>
          <FileButton label="Importar modelo preenchido" accept=".csv" onSelect={(file) => read(file, importRecords)} />
        </ViewContent>
      </Card>
      <Card className="gap-4">
        <ViewContent gap={1}>
          <Typography variant="subtitle">Planilhas (CSV)</Typography>
          <Typography color="muted">Para editar muita coisa de uma vez no Excel e trazer de volta.</Typography>
        </ViewContent>
        <ViewContent flexRow wrap gap={3}>
          <Button variant="outline" onClick={() => downloadFile('registros.csv', recordsToCsv(data.records), CSV_TYPE)}>
            <Download /> Baixar histórico e plano
          </Button>
          <FileButton label="Importar histórico e plano" accept=".csv" onSelect={(file) => read(file, importRecords)} />
        </ViewContent>
        <ViewContent flexRow wrap gap={3}>
          <Button
            variant="outline"
            onClick={() => downloadFile('materias.csv', subjectsToCsv(data.subjects), CSV_TYPE)}
          >
            <Download /> Baixar matérias
          </Button>
          <FileButton label="Importar matérias" accept=".csv" onSelect={(file) => read(file, importSubjects)} />
          <FileButton
            label="Importar turmas ofertadas"
            accept=".csv"
            onSelect={(file) => read(file, importOfferings)}
          />
        </ViewContent>
      </Card>
      <Card className="gap-4">
        <ViewContent gap={1}>
          <Typography variant="subtitle">Recomeçar</Typography>
          <Typography color="muted">Recarrega os arquivos da pasta dados do projeto.</Typography>
        </ViewContent>
        <Button variant="outline" className="w-fit" onClick={() => setPreview(previewSeed())}>
          Recarregar arquivos iniciais
        </Button>
      </Card>
      <ConfirmDialog
        isOpen={!!preview}
        title={preview?.title ?? ''}
        description={`${preview?.description ?? ''} Dá para desfazer enquanto a página estiver aberta.`}
        confirmLabel="Trocar"
        onConfirm={confirm}
        onClose={() => setPreview(null)}
      />
    </ViewContent>
  );
};
