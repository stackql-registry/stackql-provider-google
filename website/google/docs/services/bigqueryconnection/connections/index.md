--- 
title: connections
hide_title: false
hide_table_of_contents: false
keywords:
  - connections
  - bigqueryconnection
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the connections resource in the google bigqueryconnection service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connections</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connections" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigqueryconnection.connections" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the connection in the form of: `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/connections/&#123;connection_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aws" /></td>
    <td><code>object</code></td>
    <td>Amazon Web Services (AWS) properties. (id: AwsProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="azure" /></td>
    <td><code>object</code></td>
    <td>Azure properties. (id: AzureProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudResource" /></td>
    <td><code>object</code></td>
    <td>Cloud Resource properties. (id: CloudResourceProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSpanner" /></td>
    <td><code>object</code></td>
    <td>Cloud Spanner properties. (id: CloudSpannerProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Cloud SQL properties. (id: CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="configuration" /></td>
    <td><code>object</code></td>
    <td>Optional. Connector configuration. (id: ConnectorConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The creation timestamp of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description.</td>
</tr>
<tr>
    <td><CopyableCode code="friendlyName" /></td>
    <td><code>string</code></td>
    <td>User provided display name for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="hasCredential" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True, if credential is configured for this connection.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Optional. The Cloud KMS key that is used for credentials encryption. If omitted, internal Google owned encryption keys are used. Example: `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The last update timestamp of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceDataCloud" /></td>
    <td><code>object</code></td>
    <td>Optional. Salesforce DataCloud properties. This field is intended for use only by Salesforce partner projects. This field contains properties for your Salesforce DataCloud connection. (id: SalesforceDataCloudProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="spark" /></td>
    <td><code>object</code></td>
    <td>Spark properties. (id: SparkProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the connection in the form of: `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/connections/&#123;connection_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aws" /></td>
    <td><code>object</code></td>
    <td>Amazon Web Services (AWS) properties. (id: AwsProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="azure" /></td>
    <td><code>object</code></td>
    <td>Azure properties. (id: AzureProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudResource" /></td>
    <td><code>object</code></td>
    <td>Cloud Resource properties. (id: CloudResourceProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSpanner" /></td>
    <td><code>object</code></td>
    <td>Cloud Spanner properties. (id: CloudSpannerProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Cloud SQL properties. (id: CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="configuration" /></td>
    <td><code>object</code></td>
    <td>Optional. Connector configuration. (id: ConnectorConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The creation timestamp of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description.</td>
</tr>
<tr>
    <td><CopyableCode code="friendlyName" /></td>
    <td><code>string</code></td>
    <td>User provided display name for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="hasCredential" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True, if credential is configured for this connection.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Optional. The Cloud KMS key that is used for credentials encryption. If omitted, internal Google owned encryption keys are used. Example: `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The last update timestamp of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceDataCloud" /></td>
    <td><code>object</code></td>
    <td>Optional. Salesforce DataCloud properties. This field is intended for use only by Salesforce partner projects. This field contains properties for your Salesforce DataCloud connection. (id: SalesforceDataCloudProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="spark" /></td>
    <td><code>object</code></td>
    <td>Spark properties. (id: SparkProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns specified connection.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns a list of connections in the given project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-connection_id"><code>connection_id</code></a></td>
    <td>Creates a new connection.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified connection. For security reasons, also resets credential if connection properties are in the update field mask.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes connection and associated credential.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-connection_id">
    <td><CopyableCode code="connection_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns specified connection.

```sql
SELECT
name,
aws,
azure,
cloudResource,
cloudSpanner,
cloudSql,
configuration,
creationTime,
description,
friendlyName,
hasCredential,
kmsKeyName,
lastModifiedTime,
salesforceDataCloud,
spark
FROM google.bigqueryconnection.connections
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns a list of connections in the given project.

```sql
SELECT
name,
aws,
azure,
cloudResource,
cloudSpanner,
cloudSql,
configuration,
creationTime,
description,
friendlyName,
hasCredential,
kmsKeyName,
lastModifiedTime,
salesforceDataCloud,
spark
FROM google.bigqueryconnection.connections
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new connection.

```sql
INSERT INTO google.bigqueryconnection.connections (
data__aws,
data__azure,
data__cloudResource,
data__cloudSpanner,
data__cloudSql,
data__configuration,
data__description,
data__friendlyName,
data__kmsKeyName,
data__salesforceDataCloud,
data__spark,
locations_id,
projectsId,
connection_id
)
SELECT 
'{{ aws }}',
'{{ azure }}',
'{{ cloudResource }}',
'{{ cloudSpanner }}',
'{{ cloudSql }}',
'{{ configuration }}',
'{{ description }}',
'{{ friendlyName }}',
'{{ kmsKeyName }}',
'{{ salesforceDataCloud }}',
'{{ spark }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ connection_id }}'
RETURNING
name,
aws,
azure,
cloudResource,
cloudSpanner,
cloudSql,
configuration,
creationTime,
description,
friendlyName,
hasCredential,
kmsKeyName,
lastModifiedTime,
salesforceDataCloud,
spark
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: connections
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connections resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connections resource.
    - name: aws
      description: |
        Amazon Web Services (AWS) properties.
      value:
        accessRole:
          iamRoleId: "{{ iamRoleId }}"
          identity: "{{ identity }}"
          serviceAccountId: "{{ serviceAccountId }}"
        crossCloudCacheOptions:
          enabled: {{ enabled }}
        serviceDirectoryService: "{{ serviceDirectoryService }}"
    - name: azure
      description: |
        Azure properties.
      value:
        application: "{{ application }}"
        clientId: "{{ clientId }}"
        crossCloudCacheOptions:
          enabled: {{ enabled }}
        customerTenantId: "{{ customerTenantId }}"
        federatedApplicationClientId: "{{ federatedApplicationClientId }}"
        identity: "{{ identity }}"
        objectId: "{{ objectId }}"
        redirectUri: "{{ redirectUri }}"
        serviceAccountId: "{{ serviceAccountId }}"
        serviceDirectoryService: "{{ serviceDirectoryService }}"
    - name: cloudResource
      description: |
        Cloud Resource properties.
      value:
        serviceAccountId: "{{ serviceAccountId }}"
    - name: cloudSpanner
      description: |
        Cloud Spanner properties.
      value:
        database: "{{ database }}"
        databaseRole: "{{ databaseRole }}"
        maxParallelism: {{ maxParallelism }}
        useDataBoost: {{ useDataBoost }}
        useParallelism: {{ useParallelism }}
        useServerlessAnalytics: {{ useServerlessAnalytics }}
    - name: cloudSql
      description: |
        Cloud SQL properties.
      value:
        credential:
          password: "{{ password }}"
          username: "{{ username }}"
        database: "{{ database }}"
        instanceId: "{{ instanceId }}"
        serviceAccountId: "{{ serviceAccountId }}"
        type: "{{ type }}"
    - name: configuration
      description: |
        Optional. Connector configuration.
      value:
        asset:
          database: "{{ database }}"
          googleCloudResource: "{{ googleCloudResource }}"
        authentication:
          parameters: "{{ parameters }}"
          serviceAccount: "{{ serviceAccount }}"
          usernamePassword:
            password:
              plaintext: "{{ plaintext }}"
              secretType: "{{ secretType }}"
            username: "{{ username }}"
        connectorId: "{{ connectorId }}"
        endpoint:
          hostPort: "{{ hostPort }}"
        network:
          privateServiceConnect:
            networkAttachment: "{{ networkAttachment }}"
        parameters: "{{ parameters }}"
        tls:
          mode: "{{ mode }}"
          privatePki:
            trustedCertificatesPem: "{{ trustedCertificatesPem }}"
          webPki: "{{ webPki }}"
    - name: description
      value: "{{ description }}"
      description: |
        User provided description.
    - name: friendlyName
      value: "{{ friendlyName }}"
      description: |
        User provided display name for the connection.
    - name: kmsKeyName
      value: "{{ kmsKeyName }}"
      description: |
        Optional. The Cloud KMS key that is used for credentials encryption. If omitted, internal Google owned encryption keys are used. Example: \`projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]\`
    - name: salesforceDataCloud
      description: |
        Optional. Salesforce DataCloud properties. This field is intended for use only by Salesforce partner projects. This field contains properties for your Salesforce DataCloud connection.
      value:
        crossCloudCacheOptions:
          enabled: {{ enabled }}
        identity: "{{ identity }}"
        instanceUri: "{{ instanceUri }}"
        tenantId: "{{ tenantId }}"
    - name: spark
      description: |
        Spark properties.
      value:
        metastoreServiceConfig:
          metastoreService: "{{ metastoreService }}"
        serviceAccountId: "{{ serviceAccountId }}"
        sparkHistoryServerConfig:
          dataprocCluster: "{{ dataprocCluster }}"
    - name: connection_id
      value: "{{ connection_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the specified connection. For security reasons, also resets credential if connection properties are in the update field mask.

```sql
UPDATE google.bigqueryconnection.connections
SET 
data__aws = '{{ aws }}',
data__azure = '{{ azure }}',
data__cloudResource = '{{ cloudResource }}',
data__cloudSpanner = '{{ cloudSpanner }}',
data__cloudSql = '{{ cloudSql }}',
data__configuration = '{{ configuration }}',
data__description = '{{ description }}',
data__friendlyName = '{{ friendlyName }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__salesforceDataCloud = '{{ salesforceDataCloud }}',
data__spark = '{{ spark }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
aws,
azure,
cloudResource,
cloudSpanner,
cloudSql,
configuration,
creationTime,
description,
friendlyName,
hasCredential,
kmsKeyName,
lastModifiedTime,
salesforceDataCloud,
spark;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes connection and associated credential.

```sql
DELETE FROM google.bigqueryconnection.connections
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
